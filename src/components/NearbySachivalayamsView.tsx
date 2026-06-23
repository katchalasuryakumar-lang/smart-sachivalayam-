import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Search,
  Navigation,
  Clock,
  Phone,
  User,
  Star,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Heart,
  Info,
  X,
  ChevronRight,
  PhoneCall,
  ArrowUpRight,
  SlidersHorizontal,
  Flame,
  Check,
  Send,
  MessageSquare,
  Sparkles,
  HelpCircle,
  Locate
} from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { Sachivalayam } from "../types";
import {
  INITIAL_SACHIVALAYAMS,
  DISTRICT_HELPLINES,
  PINCODE_COORDINATES,
  calculateDistance,
  AP_CAPITAL_CENTER
} from "../sachivalayamData";

// Custom vector pins to bypass any Vite path bundler icon issues
const createCustomIcon = (color: string, isUser: boolean = false) => {
  return L.divIcon({
    html: `
      <div style="position: relative; display: flex; justify-content: center; align-items: center; width: 36px; height: 36px;">
        ${isUser ? `
          <!-- Pulsing dot radar animation for user location -->
          <div style="position: absolute; width: 36px; height: 36px; background-color: ${color}; border-radius: 50%; opacity: 0.35; animation: leaflet-ping 1.4s ease-in-out infinite;"></div>
        ` : ""}
        <!-- Pin shadow -->
        <div style="position: absolute; width: 28px; height: 28px; background-color: ${color}; border-radius: 50%; opacity: 0.15; filter: blur(2px); bottom: -4px;"></div>
        
        <!-- Vector Map pin icon -->
        <svg xmlns="http://www.w3.org/2500/svg" viewBox="0 0 24 24" fill="${color}" width="32" height="32" style="filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.25)); position: relative; z-index: 10;">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
    `,
    className: "custom-leaflet-pin-icon",
    iconSize: [36, 36],
    iconAnchor: [18, 32],
    popupAnchor: [0, -28]
  });
};

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  officeRef?: Sachivalayam;
}

export default function NearbySachivalayamsView() {
  // Master lists loaded into state to support local toggles (e.g. favorites)
  const [sachivalayams, setSachivalayams] = useState<Sachivalayam[]>(() => {
    const saved = localStorage.getItem("ap_sach_list");
    if (saved) return JSON.parse(saved);
    return INITIAL_SACHIVALAYAMS;
  });

  // State Management
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [activeCenter, setActiveCenter] = useState<{ lat: number; lng: number }>(AP_CAPITAL_CENTER);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [detectingGps, setDetectingGps] = useState<boolean>(false);
  const [selectedOffice, setSelectedOffice] = useState<Sachivalayam | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const saved = localStorage.getItem("ap_sach_recent");
    return saved ? JSON.parse(saved) : ["Vijayawada", "Guntur", "Visakhapatnam"];
  });

  // Route identifier for drawing direct paths
  const [routeToId, setRouteToId] = useState<string | null>(null);

  // Filters State
  const [filterType, setFilterType] = useState<"All" | "Village" | "Ward">("All");
  const [filterOpenOnly, setFilterOpenOnly] = useState<boolean>(false);
  const [filterDistance, setFilterDistance] = useState<number>(30); // max default km filter
  const [filterFavoritedOnly, setFilterFavoritedOnly] = useState<boolean>(false);
  const [filterStatewide, setFilterStatewide] = useState<boolean>(true); // default option so they can also check across whole AP

  // Leaflet references
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const markerInstancesRef = useRef<Record<string, L.Marker>>({});

  // Integrated AI Assistant state
  const [aiQuery, setAiQuery] = useState<string>("");
  const [assistantChat, setAssistantChat] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Namaste! I am your local Sachivalayam AI Guide. I can help search for offices, find operating schedules, give distances, or map transit directions. Ask me anything like:\n\n• 'Nearest Sachivalayam'\n• 'When do offices close?'\n• 'Directions to Kanuru'",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Sync state items with local storage
  useEffect(() => {
    localStorage.setItem("ap_sach_list", JSON.stringify(sachivalayams));
  }, [sachivalayams]);

  useEffect(() => {
    localStorage.setItem("ap_sach_recent", JSON.stringify(recentSearches));
  }, [recentSearches]);

  // Initialize Map Instance on mount
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Create Map
      const initializedMap = L.map(mapContainerRef.current, {
        zoomControl: true,
        attributionControl: true
      }).setView([activeCenter.lat, activeCenter.lng], 12);

      // Add high-contrast government-centric OpenStreetMap tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors'
      }).addTo(initializedMap);

      // Markers Layer group
      const markersGroup = L.layerGroup().addTo(initializedMap);
      markersGroupRef.current = markersGroup;

      mapInstanceRef.current = initializedMap;
    }

    // Auto-detect GPS coordinates on initial tab load/mount! (Requirement 1)
    detectGPSLocation(true);

    // Cleanup Leaflet instance on unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersGroupRef.current = null;
        routeLineRef.current = null;
      }
    };
  }, []);

  // Update map viewport when active center changes
  useEffect(() => {
    if (mapInstanceRef.current && activeCenter) {
      mapInstanceRef.current.setView([activeCenter.lat, activeCenter.lng], mapInstanceRef.current.getZoom());
    }
  }, [activeCenter]);

  // Detect GPS location
  const detectGPSLocation = (isInitialMount: boolean = false) => {
    setDetectingGps(true);
    setGpsError(null);
    if (!navigator.geolocation) {
      setGpsError("Geolocation is not supported by your browser status.");
      setDetectingGps(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(coords);
        setActiveCenter(coords);
        setDetectingGps(false);
        setGpsError(null);

        // Zoom map smoothly to focus on detected spot
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([coords.lat, coords.lng], 13);
        }

        // Add to recent list
        const currentLocLabel = `My Location [${coords.lat.toFixed(3)}, ${coords.lng.toFixed(3)}]`;
        if (!recentSearches.includes(currentLocLabel)) {
          setRecentSearches(prev => [currentLocLabel, ...prev.slice(0, 4)]);
        }
      },
      (error) => {
        console.warn("GPS Permission failed or timed out", error);
        
        // Silent block warning for initial mount to avoid annoying notification, simple helper state info
        if (isInitialMount) {
          setGpsError("Active user GPS block detected. Displaying sorted offices from our AP administration center (Vijayawada) - you can still see all offices below!");
        } else {
          setGpsError("GPS coordinate search timed out or permission denied. Defaulting calculations to Vijayawada administrative capital center.");
        }
        
        // Default coordinates block
        setUserLocation(AP_CAPITAL_CENTER);
        setActiveCenter(AP_CAPITAL_CENTER);
        setDetectingGps(false);
      },
      { timeout: 7000, enableHighAccuracy: true }
    );
  };

  // Helper to match text to coordinates inside the dataset
  const getMatchingCoordinate = (queryStr: string) => {
    const clean = queryStr.trim().toLowerCase();
    if (!clean || clean.length < 2) return null;

    if (PINCODE_COORDINATES[clean]) {
      return { coords: PINCODE_COORDINATES[clean], label: PINCODE_COORDINATES[clean].city, pincode: clean };
    }

    // Checking matches on cities
    for (const [pincode, data] of Object.entries(PINCODE_COORDINATES)) {
      if (data.city.toLowerCase().includes(clean)) {
        return { coords: data, label: data.city, pincode: pincode };
      }
    }
    return null;
  };

  // Search Submission
  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    if (!recentSearches.includes(query)) {
      setRecentSearches(prev => [query, ...prev.slice(0, 4)]);
    }

    const matchedCoordObj = getMatchingCoordinate(query);
    if (matchedCoordObj) {
      const coords = { lat: matchedCoordObj.coords.lat, lng: matchedCoordObj.coords.lng };
      setUserLocation(coords);
      setActiveCenter(coords);
      setGpsError(null);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setView([coords.lat, coords.lng], 13);
      }
    } else {
      const txt = query.toLowerCase();
      const matchedOffice = sachivalayams.find(
        office => office.name.toLowerCase().includes(txt) || 
                  office.address.toLowerCase().includes(txt) ||
                  office.pincode.includes(txt) ||
                  office.id.toLowerCase().includes(txt)
      );
      if (matchedOffice) {
        const coords = { lat: matchedOffice.lat, lng: matchedOffice.lng };
        setActiveCenter(coords);
        setSelectedOffice(matchedOffice);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([coords.lat, coords.lng], 15);
        }
      }
    }
  };

  const handleRecentClick = (val: string) => {
    setSearchQuery(val);
    if (val.startsWith("My Spot") || val.startsWith("My Location")) {
      detectGPSLocation();
      return;
    }
    const matchedCoordObj = getMatchingCoordinate(val);
    if (matchedCoordObj) {
      const coords = { lat: matchedCoordObj.coords.lat, lng: matchedCoordObj.coords.lng };
      setUserLocation(coords);
      setActiveCenter(coords);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setView([coords.lat, coords.lng], 13);
      }
    } else {
      const office = sachivalayams.find(
        o => o.name.toLowerCase().includes(val.toLowerCase()) || 
             o.pincode.includes(val) ||
             o.id.toLowerCase().includes(val.toLowerCase())
      );
      if (office) {
        const coords = { lat: office.lat, lng: office.lng };
        setActiveCenter(coords);
        setSelectedOffice(office);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([coords.lat, coords.lng], 15);
        }
      }
    }
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSachivalayams(prev => 
      prev.map(item => item.id === id ? { ...item, isFavorite: !item.isFavorite } : item)
    );
  };

  const triggerGetDirections = (office: Sachivalayam) => {
    if (!userLocation) {
      setUserLocation(AP_CAPITAL_CENTER);
    }
    setRouteToId(office.id);
    setActiveCenter({ lat: office.lat, lng: office.lng });
    setSelectedOffice(office);
  };

  // Distance computation reference point
  const referenceCoords = userLocation || AP_CAPITAL_CENTER;
  const matchedLocation = getMatchingCoordinate(searchQuery);

  // Helper matching terms, dealing cleanly with AP terminology
  const checkSearchMatch = (office: Sachivalayam, query: string) => {
    const rawQuery = query.trim().toLowerCase();
    if (!rawQuery) return true;

    const terms = rawQuery.split(/\s+/).filter(term => {
      const genericKeywords = [
        "sachivalayam", "sachivalayams", "sachivalaya", "sachivalayas",
        "office", "offices", "ward", "wards", "village", "villages",
        "grama", "gsws", "ap", "andhra", "pradesh", "government", "gov"
      ];
      return term.length > 0 && !genericKeywords.includes(term);
    });

    if (terms.length === 0) return true;

    return terms.every(term => {
      return (
        office.name.toLowerCase().includes(term) ||
        office.address.toLowerCase().includes(term) ||
        office.pincode.includes(term) ||
        office.id.toLowerCase().includes(term) ||
        office.contactPerson.toLowerCase().includes(term)
      );
    });
  };

  // Filter office data matches and Sort by shortest distance automatically (Requirement 13)
  const processedOffices = sachivalayams
    .map(office => {
      const distance = calculateDistance(
        referenceCoords.lat,
        referenceCoords.lng,
        office.lat,
        office.lng
      );
      return { ...office, calculatedDistance: distance };
    })
    .filter(office => {
      if (filterType !== "All" && office.type !== filterType) return false;
      if (filterOpenOnly && office.liveStatus !== "Open") return false;
      if (!filterStatewide && office.calculatedDistance > filterDistance) return false;
      if (filterFavoritedOnly && !office.isFavorite) return false;

      if (searchQuery.trim()) {
        const isMatchedCoordinate = !!matchedLocation;
        const matchesText = checkSearchMatch(office, searchQuery);
        if (!matchesText && !isMatchedCoordinate) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => a.calculatedDistance - b.calculatedDistance);

  // Update Leaflet Marker Layers dynamically
  useEffect(() => {
    if (!mapInstanceRef.current || !markersGroupRef.current) return;

    // Clear existing layer items
    markersGroupRef.current.clearLayers();
    markerInstancesRef.current = {};

    // 1. Add User Reference Pin
    if (userLocation) {
      const userMarker = L.marker([userLocation.lat, userLocation.lng], {
        icon: createCustomIcon("#dc2626", true) // Crimson red pulsing
      }).addTo(markersGroupRef.current);

      userMarker.bindPopup(`
        <div class="font-sans text-xs p-1">
          <span class="font-bold text-blue-900 text-[10px] uppercase block leading-none">Your Location</span>
          <p class="text-slate-800 font-semibold text-xs mt-1">Anchor Center Point</p>
          <p class="text-[9px] text-slate-400 mt-0.5">We measure distances from here.</p>
        </div>
      `);
    }

    // 2. Add Office Pin Locations
    processedOffices.forEach(office => {
      const isSelected = selectedOffice?.id === office.id;
      // Blue for Wards, green for Villages
      const color = office.type === "Village" ? "#16a34a" : "#2563eb";
      
      const marker = L.marker([office.lat, office.lng], {
        icon: createCustomIcon(color, false)
      }).addTo(markersGroupRef.current);

      marker.bindPopup(`
        <div class="font-sans text-xs p-1.5 space-y-1.5 w-48">
          <div class="flex items-center justify-between">
            <span class="inline-block px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
              office.type === 'Village' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
            }">${office.type} Office</span>
            <span class="text-[9px] font-mono text-slate-450 font-bold">#${office.id.split('-').pop()}</span>
          </div>
          <h4 class="font-extrabold text-slate-900 leading-snug">${office.name}</h4>
          <p class="text-slate-500 text-[10px] leading-tight line-clamp-2">${office.address}</p>
          <div class="text-[10px] text-slate-600 space-y-0.5 pt-1 border-t border-slate-100">
            <p>🕒 Hours: <b>${office.timings}</b></p>
            <p>📞 Phone: <b>${office.phone}</b></p>
            <p>📍 Distance: <b>${office.calculatedDistance} km away</b></p>
          </div>
        </div>
      `);

      // Store in ref dictionary
      markerInstancesRef.current[office.id] = marker;

      marker.on("click", () => {
        setSelectedOffice(office);
        setActiveCenter({ lat: office.lat, lng: office.lng });
      });

      if (isSelected) {
        // Delay trigger pop to allow Leaflet rendering ticks
        setTimeout(() => {
          if (mapInstanceRef.current) {
            marker.openPopup();
          }
        }, 80);
      }
    });
  }, [processedOffices, userLocation, selectedOffice]);

  // Handle zooming and highlighting a marker dynamically (Requirement 6)
  const handleCardClick = (office: Sachivalayam) => {
    setSelectedOffice(office);
    setActiveCenter({ lat: office.lat, lng: office.lng });
    
    // Zoom map closer
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([office.lat, office.lng], 15);
    }

    // Auto trigger popup opening on our Leaflet reference structure
    const targetMarker = markerInstancesRef.current[office.id];
    if (targetMarker) {
      setTimeout(() => {
        targetMarker.openPopup();
      }, 100);
    }
  };

  // Handle Dotted Polyline Route drawing
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    if (routeLineRef.current) {
      mapInstanceRef.current.removeLayer(routeLineRef.current);
      routeLineRef.current = null;
    }

    if (routeToId && userLocation) {
      const targetOffice = processedOffices.find(s => s.id === routeToId);
      if (targetOffice) {
        const coords: [number, number][] = [
          [userLocation.lat, userLocation.lng],
          [targetOffice.lat, targetOffice.lng]
        ];

        const line = L.polyline(coords, {
          color: "#2563eb",
          weight: 4,
          dashArray: "8, 8",
          opacity: 0.9
        }).addTo(mapInstanceRef.current);

        routeLineRef.current = line;

        // Animate map view bounds to cover both points
        mapInstanceRef.current.fitBounds(coords, { padding: [50, 50] });
      }
    }
  }, [routeToId, userLocation, processedOffices]);

  // Integrated AI Assistant dynamic answers generator
  const handleAiSendMessage = (queryText: string) => {
    const userQuery = queryText.trim();
    if (!userQuery) return;

    const userMsgId = `user-${Date.now()}`;
    const botMsgId = `assistant-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Add User query item
    const updatedHistory = [
      ...assistantChat,
      { id: userMsgId, role: "user" as const, text: userQuery, timestamp }
    ];
    setAssistantChat(updatedHistory);
    setAiQuery("");

    // Simulate bot thinking wait
    setTimeout(() => {
      const clean = userQuery.toLowerCase();
      let reply = "I am tracking AP government databases but could not fully isolate that query details. Try asking for specific office timings ('Office Timings'), listing nearest offices ('Nearest Sachivalayam'), or getting directions ('Directions to Patamata').";
      let officeRef: Sachivalayam | undefined = undefined;

      const nearestOffice = processedOffices[0];

      if (clean.includes("nearest") || clean.includes("closest") || clean.includes("near me") || clean.includes("where is")) {
        if (nearestOffice) {
          reply = `Based on your current reference coordinates, the **nearest office** is **${nearestOffice.name}** (ID: ${nearestOffice.id}). It is located at **${nearestOffice.address}** and is just **${nearestOffice.calculatedDistance} km** away.\n\nIt is currently **${nearestOffice.liveStatus}** (${nearestOffice.timings}) with a ${nearestOffice.crowdLevel.toLowerCase()} crowd volume. `;
          officeRef = nearestOffice;
        } else {
          reply = "I couldn't locate any nearby Sachivalayams within your chosen search distance. Try dragging the max distance slider further right (up to 40km) or type a bigger city like 'Vijayawada' to widen the search radar range.";
        }
      } else if (clean.includes("direction") || clean.includes("route") || clean.includes("how to go") || clean.includes("navigate")) {
        if (nearestOffice) {
          reply = `To navigate to **${nearestOffice.name}** (${nearestOffice.calculatedDistance} km away):\n\n1. Simply click the **'Get Directions'** button on its card below.\n2. A direct route polyline will display on the OpenStreetMap visual radar map. \n3. You can click its link to open official turn-by-turn navigations.`;
          officeRef = nearestOffice;
        } else {
          reply = "To draw directions, select an office card from the list below and tap its 'Get Directions' button path. This will render an active route trace on our Leaflet OpenStreetMap.";
        }
      } else if (clean.includes("timing") || clean.includes("hour") || clean.includes("when do") || clean.includes("close") || clean.includes("open")) {
        if (nearestOffice) {
          reply = `The standard operating timings for Grama and Ward Sachivalayams in Andhra Pradesh are:\n\n• **Ward Sachivalayams**: 9:00 AM - 5:30 PM (Mon to Sat)\n• **Village/Grama Sachivalayams**: 9:30 AM - 6:00 PM (Mon to Sat)\n\nYour nearest office (**${nearestOffice.name}**) is a **${nearestOffice.type}** Sachivalayam, scheduled open from **${nearestOffice.timings}** and is currently reported **${nearestOffice.liveStatus}** now containing a waiting estimate of **${nearestOffice.estimatedWaitTime}**.`;
          officeRef = nearestOffice;
        } else {
          reply = "Grama/Village Sachivalayams are open Monday to Saturday from **9:30 AM to 6:00 PM**, while Ward Sachivalayams operate from **9:00 AM to 5:30 PM**. Offices remain closed on Sundays and public holidays.";
        }
      } else {
        // Generic word lookup helper
        const matched = sachivalayams.find(office => 
          clean.includes(office.name.toLowerCase().split(" ")[0]) ||
          clean.includes(office.address.toLowerCase().split(",")[0]) ||
          clean.includes(office.pincode)
        );
        if (matched) {
          const distanceLabel = userLocation ? `${calculateDistance(referenceCoords.lat, referenceCoords.lng, matched.lat, matched.lng)} km` : "Direct";
          reply = `Found matches for **${matched.name}** (ID: ${matched.id}). It resides at **${matched.address}** (${distanceLabel} from you). Timings are **${matched.timings}**, reachable at **${matched.phone}**.`;
          officeRef = matched;
        }
      }

      setAssistantChat(prev => [
        ...prev,
        { id: botMsgId, role: "assistant" as const, text: reply, timestamp, officeRef }
      ]);
    }, 450);
  };

  return (
    <div className="space-y-6" id="sachivalayam-locator-page">
      {/* 1. Header with Government of Andhra Pradesh Theme Design */}
      <div className="bg-gradient-to-r from-blue-800 to-indigo-950 text-white p-6 sm:p-8 rounded-3xl border border-blue-700 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-100 bg-blue-900 border border-blue-700 px-3 py-1 rounded-md inline-block">
            🌐 Department of Grama Ward Sachivalayams
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Grama / Ward Sachivalayam Locator
          </h2>
          <p className="text-xs sm:text-sm font-medium text-slate-300">
            Official high-contrast OpenStreetMap mapping interface. Detect coordinates, measure real-time road distances, and view office schedules in Andhra Pradesh.
          </p>
        </div>
        
        {/* Flag badge */}
        <div className="flex items-center gap-3 shrink-0 bg-white/5 p-3 rounded-2xl border border-white/10">
          <div className="h-10 w-1.5 rounded-full bg-amber-400"></div>
          <div className="text-xs">
            <p className="font-extrabold text-blue-105">Andhra Pradesh State</p>
            <p className="text-[10px] text-slate-455 font-mono">Government of AP Service</p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes leaflet-ping {
          0% { transform: scale(0.65); opacity: 0.9; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}} />

      {/* 2. Search & Location Control Tools */}
      <div className="bg-white p-5 rounded-3xl border border-slate-205 shadow-2xs space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
            <input
              type="text"
              placeholder="Search by area (Patamata, Kanuru, Guntur, Arundelpet) or 6-digit Pincode (e.g. 520007)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs sm:text-sm font-medium text-slate-850 placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-none focus:bg-white transition-all shadow-3xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-650 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2.5 w-full md:w-auto self-stretch">
            <button
              type="submit"
              className="flex-1 md:flex-none px-6 py-3.5 text-xs bg-blue-750 hover:bg-blue-800 text-white rounded-2xl font-black transition-all cursor-pointer shadow-xs text-center"
            >
              Search Point
            </button>
            <button
              type="button"
              onClick={() => detectGPSLocation()}
              disabled={detectingGps}
              className={`px-5 py-3.5 text-xs border border-blue-200 text-blue-700 font-bold bg-blue-50 hover:bg-blue-100 rounded-2xl transition-all cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap ${
                detectingGps ? "opacity-75" : ""
              }`}
            >
              {detectingGps ? (
                <>
                  <Compass className="w-4 h-4 animate-spin text-blue-705" />
                  <span>Locating Coordinates...</span>
                </>
              ) : (
                <>
                  <Locate className="w-4 h-4 text-blue-755 animate-pulse" />
                  <span>Retrieve My GPS</span>
                </>
              )}
            </button>
          </div>
        </form>

        {gpsError && (
          <div className="p-3.5 bg-blue-50/60 text-indigo-905 rounded-xl border border-blue-200 flex items-start gap-2.5 text-xs font-semibold">
            <Info className="w-4.5 h-4.5 text-blue-700 shrink-0 mt-0.5" />
            <p className="flex-1 leading-relaxed text-slate-700">{gpsError}</p>
          </div>
        )}

        {matchedLocation && (
          <div className="p-3 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 flex items-center gap-2.5 text-xs font-semibold">
            <Check className="w-4 h-4 text-white bg-green-600 rounded-full p-0.5 shrink-0" />
            <p className="flex-1">
              Active Focus Point set to: <strong className="text-emerald-950">{matchedLocation.label}</strong> (Pincode: {matchedLocation.pincode}). Distances are automatically measured from this block center.
            </p>
          </div>
        )}

        {/* Quick Suggestions list */}
        {recentSearches.length > 0 && (
          <div className="flex items-center gap-2 text-xs overflow-hidden pt-1">
            <span className="text-slate-400 font-extrabold shrink-0 uppercase tracking-wider text-[9px]">Quick Jumps:</span>
            <div className="flex gap-2 overflow-x-auto py-0.5 no-scrollbar flex-1">
              {recentSearches.map((v, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleRecentClick(v)}
                  className="px-3 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-800 text-slate-700 font-bold rounded-full cursor-pointer transition-colors whitespace-nowrap border border-slate-200 text-[10px]"
                >
                  📍 {v}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setRecentSearches([])}
                className="text-red-500 hover:underline px-2 text-[10px] font-bold shrink-0"
              >
                Clear History
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. LEAFLET MAP VISUAL CANVAS FRAME */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div className="bg-slate-900 text-slate-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1 px-1.5 bg-blue-900 border border-blue-700 text-amber-400 rounded-md animate-pulse">
              <Compass className="w-4.5 h-4.5 shrink-0" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">Live Andhra Pradesh Georecord Radar Map</h4>
              <p className="text-[10px] text-slate-400 font-mono">
                Marker Coordinates: {activeCenter.lat.toFixed(4)}°N, {activeCenter.lng.toFixed(4)}°E • Zoom View Active
              </p>
            </div>
          </div>
          <div className="flex gap-3 text-xs justify-start shrink-0">
            <span className="flex items-center gap-1.5 font-bold text-slate-350">
              <span className="h-2.5 w-2.5 bg-emerald-500 rounded-full inline-block"></span> Village
            </span>
            <span className="flex items-center gap-1.5 font-bold text-slate-350">
              <span className="h-2.5 w-2.5 bg-blue-500 rounded-full inline-block"></span> Ward
            </span>
            <span className="flex items-center gap-1.5 font-bold text-slate-350">
              <span className="h-2.5 w-2.5 bg-[#dc2626] rounded-full inline-block animate-pulse"></span> Your Spot
            </span>
          </div>
        </div>

        {/* Map Canvas viewport element */}
        <div className="h-[440px] w-full bg-slate-100 relative z-10 border-b">
          {detectingGps && !userLocation && (
            <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-xs flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-2xl border text-center shadow-lg space-y-3 max-w-xs">
                <Compass className="w-10 h-10 text-blue-700 animate-spin mx-auto" />
                <h4 className="font-bold text-sm text-slate-800">Pinpointing GPS Coordinates...</h4>
                <p className="text-xs text-slate-500">Please authorize browser location access when prompted.</p>
              </div>
            </div>
          )}
          <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: "100%" }} />
        </div>

        {/* Quick Instructions overlay row */}
        <div className="bg-slate-50 px-5 py-3 text-xs text-slate-505 flex flex-col sm:flex-row items-center justify-between gap-2.5 rounded-b-3xl">
          <p className="text-[11px] font-medium text-slate-600">
            💡 <strong>Interact:</strong> Tap any marker balloon on the map to trigger timings and officer info card lookup.
          </p>
          <span className="text-[10px] text-slate-400 font-mono uppercase bg-white border px-2 py-0.5 rounded">High density AP GPS Grid v2.4</span>
        </div>
      </div>

      {/* ACTIVE DIRECTION STEP OVERLAY */}
      {routeToId && selectedOffice && (
        <div className="p-5 bg-blue-50 border border-blue-200 rounded-3xl animate-fade-in space-y-3">
          <div className="flex justify-between items-center border-b border-blue-100 pb-2">
            <span className="text-xs font-bold text-blue-950 uppercase flex items-center gap-1.5">
              <Compass className="w-4 h-4 animate-spin text-blue-705" />
              Transit Vector Route Plotter Active
            </span>
            <button
              type="button"
              onClick={() => setRouteToId(null)}
              className="text-xs text-red-650 hover:text-red-800 font-extrabold cursor-pointer"
            >
              ✕ Clear Transit Polyline
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div className="space-y-1 text-xs">
              <p className="font-extrabold text-blue-900">
                Route Track: From Your Focus Pin ↔ {selectedOffice.name}
              </p>
              <p className="text-slate-600 leading-relaxed text-[11.5px]">
                Calculated direct displacement: <strong className="text-slate-800">{selectedOffice.calculatedDistance} KM</strong>. 
                Estimated motorcycle transit: <strong className="text-slate-800">{~~(selectedOffice.calculatedDistance * 1.8 + 4)} minutes</strong> via urban/village roadways.
              </p>
            </div>
            <div className="shrink-0 self-center">
              <a
                href={`https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${referenceCoords.lat}%2C${referenceCoords.lng}%3B${selectedOffice.lat}%2C${selectedOffice.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all shadow-xs"
              >
                <span>Launch GPS Navigator</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 4. HEADING SECTION WITH COUNT & REF POINT DISPLAY */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5 pt-3" id="nearby-offices-heading-section">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <MapPin className="text-blue-700 w-6 h-6 animate-pulse" />
            Nearby Sachivalayams Around You
          </h3>
          <p className="text-xs text-slate-500 font-semibold bg-slate-100 border rounded-lg px-2.5 py-1 inline-block text-slate-705">
            🎯 {detectingGps 
              ? "Scanning local AP coordinates..." 
              : `Total found: ${processedOffices.length} Sachivalayams found near your location`
            }
          </p>
        </div>

        {/* Dynamic Categorized Filters for Card list */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="bg-white border text-slate-700 p-2 rounded-xl text-xs font-bold focus:ring-1 focus:ring-blue-600 focus:outline-none cursor-pointer"
          >
            <option value="All">All Types</option>
            <option value="Village">Village Only</option>
            <option value="Ward">Ward Only</option>
          </select>

          <button
            type="button"
            onClick={() => setFilterOpenOnly(!filterOpenOnly)}
            className={`p-2 px-3 rounded-xl border font-bold transition-all cursor-pointer ${
              filterOpenOnly 
                ? "bg-green-650 text-white border-green-650"
                : "bg-white text-slate-650 border-slate-250 hover:bg-slate-50"
            }`}
          >
            {filterOpenOnly ? "🟢 Open Now Only" : "🕒 Any Schedule"}
          </button>

          <button
            type="button"
            onClick={() => setFilterStatewide(!filterStatewide)}
            className={`p-2 px-3 rounded-xl border font-bold transition-all cursor-pointer ${
              filterStatewide 
                ? "bg-blue-750 text-white border-blue-750"
                : "bg-white text-slate-650 border-slate-250 hover:bg-slate-50"
            }`}
          >
            {filterStatewide ? "🗺️ Statewide AP Limit" : "📍 Local Radius (30km)"}
          </button>
        </div>
      </div>

      {/* 5. RESPONSIVE CARD LIST BEHIND THE MAP (GRID SYSTEM) (Requirements 3, 10, 11, 12, 13) */}
      {detectingGps ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse" id="sachivalayam-loading-skeleton">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="p-5 rounded-3xl border border-slate-205 bg-white space-y-4">
              <div className="flex justify-between items-start">
                <div className="h-4.5 w-24 bg-slate-200 rounded"></div>
                <div className="h-8 w-8 bg-slate-200 rounded-full"></div>
              </div>
              <div className="space-y-1.5">
                <div className="h-6 w-5/6 bg-slate-200 rounded"></div>
                <div className="h-3 w-full bg-slate-100 rounded"></div>
                <div className="h-3 w-2/3 bg-slate-100 rounded"></div>
              </div>
              <div className="h-10 w-full bg-slate-150 rounded-xl pt-2"></div>
            </div>
          ))}
        </div>
      ) : processedOffices.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-200 space-y-4 shadow-sm" id="empty-state-card">
          <div className="h-14 w-14 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto border border-red-100">
            <MapPin className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-extrabold text-slate-850">No nearby Sachivalayams found.</h4>
            <p className="text-xs text-slate-505 leading-relaxed max-w-sm mx-auto">
              We couldn't locate any matching government offices near your search range. Expand your settings to "Statewide AP Limit" above or check another area.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setFilterType("All");
              setFilterDistance(40);
              setFilterOpenOnly(false);
              setFilterFavoritedOnly(false);
              setFilterStatewide(true);
              setSearchQuery("");
            }}
            className="px-5 py-2.5 bg-blue-100 hover:bg-blue-200 text-blue-750 font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Reset Mapping Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="sachivalayam-offices-cards-grid">
          {processedOffices.map((office) => {
            const isSelected = selectedOffice?.id === office.id;
            const isRouteActive = routeToId === office.id;
            return (
              <div
                key={office.id}
                onClick={() => handleCardClick(office)}
                className={`p-5 rounded-3xl border text-left flex flex-col justify-between space-y-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer ${
                  isSelected
                    ? "border-blue-600 bg-blue-50/15 shadow-sm ring-2 ring-blue-600/20"
                    : "border-slate-200 bg-white hover:border-blue-400"
                }`}
              >
                <div className="space-y-3">
                  {/* Category badge, ID number and bookmark handle */}
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
                          office.type === "Village" 
                            ? "bg-green-50 text-green-700 border border-green-150" 
                            : "bg-blue-50 text-blue-700 border border-blue-150"
                        }`}>
                          {office.type} Sachivalayam
                        </span>
                        <span className="text-[9px] font-mono text-slate-400">ID: {office.id}</span>
                      </div>
                      
                      <h4 className="text-base font-black text-slate-900 tracking-tight mt-1.5 leading-snug">
                        {office.name}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => toggleFavorite(office.id, e)}
                      className="p-1.5 bg-slate-50 hover:bg-red-50 rounded-full text-slate-300 hover:text-red-500 border border-slate-100 shrink-0 transition-colors cursor-pointer"
                    >
                      <Heart className={`w-3.5 h-3.5 ${office.isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                    </button>
                  </div>

                  {/* Physical Address detail */}
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-start gap-2 text-xs">
                    <MapPin className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-slate-800 font-medium leading-relaxed">{office.address}</p>
                      <p className="text-[10px] text-slate-450 mt-1">
                        Pincode: <b className="text-slate-700">{office.pincode}</b>
                      </p>
                    </div>
                  </div>

                  {/* support contacts and operating timeline stats */}
                  <div className="grid grid-cols-2 gap-3 text-xs border-b border-dashed border-slate-200 pb-3">
                    <div className="space-y-1">
                      <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-widest block">OPERATING TIMINGS</span>
                      <div className="flex items-center gap-1 text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="font-bold text-slate-800 text-[10px]">{office.timings}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-widest block">TELEPHONE SUPPORT</span>
                      <div className="flex items-center gap-1 text-slate-700">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="font-semibold text-slate-800 text-[10px]">{office.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Distance details, live status indicator and waiting estimate */}
                  <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] pt-1 text-slate-600">
                    <div className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>{office.contactPerson.split(" (")[0]}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded-md text-[10.5px]">
                        🚗 {office.calculatedDistance} km away
                      </span>
                      
                      <span className={`inline-flex items-center gap-1 py-0.5 px-2 bg-slate-100 rounded-full font-bold text-[9px] ${
                        office.liveStatus === "Open" ? "text-green-800" : "text-red-800"
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${office.liveStatus === "Open" ? "bg-green-500 inline-block" : "bg-red-500 inline-block"}`}></span>
                        {office.liveStatus}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons (Requirement 3: Call & Get Directions) */}
                <div className="pt-3 border-t border-slate-100 flex gap-2 w-full justify-between items-center" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={`tel:${office.phone}`}
                    className="p-2 border hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors border-slate-200"
                    title="Voice Call Support Desk"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-slate-450" />
                    <span className="text-[10px] font-bold">Call Office</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => triggerGetDirections(office)}
                    className={`px-4 py-2 text-[10.5px] font-black rounded-xl transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer flex-1 ${
                      isRouteActive
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-blue-700 hover:bg-blue-800 text-white"
                    }`}
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{isRouteActive ? "Route Is Plotted" : "Get Directions"}</span>
                    <ArrowUpRight className="w-3 h-3 text-blue-150" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 6. AI COORDIATOR CHATBOT DESK (INTEGRATED COMPLEMENT) */}
      <div className="bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden flex flex-col shadow-3xs mt-10" id="local-ai-assistant">
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-4.5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4.5 h-4.5 text-amber-305 animate-pulse shrink-0" />
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-100">Live AI Sachivalayam Coordinator Desk</h4>
              <p className="text-[10px] text-slate-400">Ask operating timelines, public holiday calendars or transit guides</p>
            </div>
          </div>
          <span className="text-[9px] font-black px-2.5 py-0.5 bg-slate-950 rounded-md border border-slate-800 text-blue-300 self-start sm:self-auto shrink-0 uppercase tracking-widest">
            OFFLINE HEURISTIC ACTIVE
          </span>
        </div>

        {/* Chat Messages */}
        <div className="p-4 sm:p-5 space-y-4 max-h-[260px] overflow-y-auto bg-slate-100/40 custom-scrollbar">
          {assistantChat.map((msg) => (
            <div key={msg.id} className={`flex items-start gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && (
                <div className="h-7 w-7 rounded-lg bg-blue-100 border border-blue-200 flex items-center justify-center shrink-0 text-blue-700 font-extrabold text-[11px]">
                  AI
                </div>
              )}

              <div className={`p-3.5 rounded-2xl max-w-[85%] text-xs shrink-0 whitespace-pre-line leading-relaxed ${
                msg.role === "user" 
                  ? "bg-blue-700 text-white rounded-tr-none self-end" 
                  : "bg-white text-slate-800 border rounded-tl-none text-slate-700 shadow-3xs"
              }`}>
                {msg.text}

                {/* Inner reference shortcut panel */}
                {msg.officeRef && (
                  <div className="mt-3 pt-2.5 border-t border-dashed border-slate-205 flex flex-wrap gap-2.5 items-center justify-between text-[11px]">
                    <span className="text-slate-500 font-bold">Office Match: <b className="text-blue-900">{msg.officeRef.name}</b></span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleCardClick(msg.officeRef!)}
                        className="text-blue-750 hover:underline font-bold"
                      >
                        📍 View Map
                      </button>
                      <button
                        onClick={() => triggerGetDirections(msg.officeRef!)}
                        className="text-emerald-700 hover:underline font-bold ml-1"
                      >
                        🚀 Trace Route
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Ask Suggested query Pill buttons */}
        <div className="px-4 py-2 border-t bg-slate-50 flex flex-wrap gap-2 items-center">
          <span className="text-[9px] font-extrabold uppercase text-slate-400 shrink-0">Suggestions:</span>
          <button
            onClick={() => handleAiSendMessage("Where is the closest office near me?")}
            className="bg-white hover:bg-blue-50 text-[10px] text-slate-700 hover:text-blue-900 border font-bold px-2.5 py-1 rounded-full text-left cursor-pointer transition-colors"
          >
            🔎 Closest Office?
          </button>
          <button
            onClick={() => handleAiSendMessage("What are standard office hours and holidays?")}
            className="bg-white hover:bg-blue-50 text-[10px] text-slate-700 hover:text-blue-900 border font-bold px-2.5 py-1 rounded-full text-left cursor-pointer transition-colors"
          >
            🕒 Stand Timings
          </button>
        </div>

        {/* Inputs bar */}
        <div className="p-3 bg-white border-t flex items-center gap-2">
          <input
            type="text"
            placeholder="Type your question about Mandal collectors, timings, or coordinates..."
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAiSendMessage(aiQuery)}
            className="flex-1 border bg-slate-50 border-slate-350 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none placeholder-slate-400"
          />
          <button
            type="button"
            onClick={() => handleAiSendMessage(aiQuery)}
            className="p-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* EMERGENCY STATE DISTRICT HELPLINES */}
      <div className="bg-red-50/45 p-5 rounded-3xl border border-red-200 mt-6 space-y-3" id="district-helplines-card">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4.5 h-4.5 text-red-650 shrink-0" />
          <h4 className="text-xs font-black uppercase tracking-wide text-red-900">Andhra Pradesh Regional Collector Support Lines</h4>
        </div>
        <div className="bg-white rounded-2xl border divide-y overflow-hidden text-xs">
          <div className="p-3 flex items-center justify-between">
            <div>
              <p className="font-extrabold text-slate-800">Spandana Grievance Helpline</p>
              <p className="text-[10px] text-slate-450 font-medium">Official Toll-Free Complaint Dialdesk</p>
            </div>
            <a
              href="tel:1902"
              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-[10.5px] font-bold rounded-lg"
            >
              📞 Dial 1902
            </a>
          </div>
          {DISTRICT_HELPLINES.slice(0, 4).map((d, index) => (
            <div key={index} className="p-2.5 px-3 flex items-center justify-between hover:bg-slate-50/50">
              <span className="font-semibold text-slate-700 font-medium">{d.district} Collector office</span>
              <a href={`tel:${d.collectorContact}`} className="font-mono font-bold text-blue-700 text-[11px] hover:underline">
                {d.collectorContact}
              </a>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
