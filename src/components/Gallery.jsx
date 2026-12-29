import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Vessels & Fleet',
    title: 'Deep-Sea Container Operations',
    caption: 'Global container shipping corridors and commercial fleet management standards.',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 2,
    category: 'Navigation & Bridge',
    title: 'Modern Bridge Instrumentation',
    caption: 'Electronic chart display and maritime navigation awareness for deck officers.',
    image: 'https://images.unsplash.com/photo-1559297434-fae8a1916a79?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 3,
    category: 'Consultancy & Briefings',
    title: 'Career & Document Advisory Sessions',
    caption: 'Structured maritime CV review and interview preparation discussions.',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 4,
    category: 'Port & Terminals',
    title: 'International Port Logistics',
    caption: 'Understanding terminal turnaround, cargo handling, and port state expectations.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 5,
    category: 'Vessels & Fleet',
    title: 'Bulk & Tanker Maritime Sectors',
    caption: 'Insights into specialized vessel endorsements and sea-time pathways.',
    image: 'https://images.unsplash.com/photo-1505832018823-50331d70d237?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 6,
    category: 'Consultancy & Briefings',
    title: 'Mumbai Consultancy Desk',
    caption: 'Professional marine guidance from our Goregaon East, Mumbai office.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
  },
];

const CATEGORIES = ['All', 'Vessels & Fleet', 'Navigation & Bridge', 'Port & Terminals', 'Consultancy & Briefings'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="text-horizon-600 font-bold text-xs uppercase tracking-widest">Maritime Visuals</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            Sector &amp; Consultancy Gallery
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            A glimpse into the global maritime industry, shipping operations, and our advisory workspace.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                activeCategory === category
                  ? 'bg-horizon-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm hover:shadow-xl transition cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition duration-500 opacity-95 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <ZoomIn className="w-4 h-4 text-horizon-400" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-horizon-400 mb-1">
                  {item.category}
                </span>
                <h3 className="font-bold text-lg leading-snug">{item.title}</h3>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full max-h-[70vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close Preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-950/80 hover:bg-horizon-600 text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-horizon-500">
                {selectedItem.category}
              </span>
              <h3 className="text-xl font-bold mt-1">{selectedItem.title}</h3>
              <p className="text-sm text-slate-300 mt-2">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
