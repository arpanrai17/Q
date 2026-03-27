import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function DishCard({ dish, quantity = 0, onUpdateQuantity }) {
    const [imgLoaded, setImgLoaded] = useState(false);
    const [imgError, setImgError] = useState(false);
    const isVeg = dish.type === 'veg';
    const hasImage = dish.image_url && !imgError;

    // Card WITHOUT image — compact list-style layout
    if (!hasImage) {
        return (
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg transition-all duration-300 p-5 flex gap-4 items-center">
                {/* Veg/Non-veg indicator */}
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${isVeg ? 'border-green-500' : 'border-red-500'}`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-base text-charcoal leading-tight truncate">{dish.name}</h3>
                    {dish.description && (
                        <p className="text-slate-400 text-xs mt-1 line-clamp-2">{dish.description}</p>
                    )}
                    <span className="font-black text-charcoal text-sm mt-1 block">₹{Number(dish.price).toFixed(0)}</span>
                </div>

                {/* Action */}
                <div className="flex-shrink-0">
                    {quantity === 0 ? (
                        <button
                            onClick={() => onUpdateQuantity && onUpdateQuantity(1)}
                            className="bg-primary text-charcoal px-5 py-2 rounded-xl text-xs font-black shadow-sm hover:bg-[#F0C900] active:scale-95 transition-all"
                        >
                            Add
                        </button>
                    ) : (
                        <div className="flex items-center bg-slate-50 rounded-xl px-1 py-1 border border-primary/20">
                            <button onClick={() => onUpdateQuantity && onUpdateQuantity(quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-charcoal shadow-sm">
                                <span className="material-symbols-outlined text-sm">remove</span>
                            </button>
                            <motion.span key={quantity} initial={{ y: -4, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                                className="w-7 text-center text-sm font-black text-charcoal">{quantity}</motion.span>
                            <button onClick={() => onUpdateQuantity && onUpdateQuantity(quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-lg bg-primary text-charcoal shadow-sm active:scale-95 transition-transform">
                                <span className="material-symbols-outlined text-sm">add</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Card WITH image — standard card layout
    return (
        <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-charcoal/5 transition-all duration-500">
            {/* Image */}
            <div className="relative aspect-square overflow-hidden bg-slate-50">
                {!imgLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
                    </div>
                )}
                <img
                    src={dish.image_url}
                    alt={dish.name}
                    loading="lazy"
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 
                        ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                />

                {/* Veg/Non-Veg Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg shadow-sm border border-white/20">
                    <span className={`material-symbols-outlined text-[10px] font-black ${isVeg ? 'text-green-600' : 'text-red-600'}`}>
                        fiber_manual_record
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col gap-2">
                <div className="flex justify-between items-start gap-2">
                    <h3 className="font-extrabold text-lg leading-tight text-charcoal group-hover:text-[#9E9147] transition-colors line-clamp-2 min-h-[50px]">
                        {dish.name}
                    </h3>
                    <span className="font-black text-charcoal text-lg shrink-0">
                        ₹{Number(dish.price).toFixed(0)}
                    </span>
                </div>

                {dish.description && (
                    <p className="text-slate-400 text-xs font-medium leading-relaxed line-clamp-2 min-h-[32px]">
                        {dish.description}
                    </p>
                )}

                <div className="mt-4 flex items-center justify-end">
                    <div className="flex items-center">
                        {quantity === 0 ? (
                            <button
                                onClick={() => onUpdateQuantity && onUpdateQuantity(1)}
                                className="bg-primary text-charcoal px-6 py-2.5 rounded-xl text-xs font-black shadow-lg shadow-primary/20 hover:bg-[#F0C900] hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
                            >
                                <span className="material-symbols-outlined text-sm">add</span> Add
                            </button>
                        ) : (
                            <div className="flex items-center bg-[#F4F2E6] rounded-xl px-1 py-1 border border-primary/20 shadow-sm">
                                <button
                                    onClick={() => onUpdateQuantity && onUpdateQuantity(quantity - 1)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-charcoal hover:bg-white/80 transition-colors shadow-sm"
                                >
                                    <span className="material-symbols-outlined text-sm">remove</span>
                                </button>
                                <motion.span
                                    key={quantity}
                                    initial={{ y: -5, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="w-8 text-center text-sm font-black text-charcoal"
                                >
                                    {quantity}
                                </motion.span>
                                <button
                                    onClick={() => onUpdateQuantity && onUpdateQuantity(quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-charcoal shadow-sm active:scale-95 transition-transform"
                                >
                                    <span className="material-symbols-outlined text-sm">add</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
