import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import ErrorDialog from '../components/ErrorDialog';

const PLANS = [
    {
        id: 'starter',
        name: 'Starter',
        price: 69,
        description: 'Perfect for small cafes just getting started.',
        features: [
            'Up to 20 menu items',
            'Up to 3 QR codes',
            'Order management system',
        ],
        notIncluded: [
            'Analytics dashboard',
            'Offers & promo codes',
            "Chef's Picks billboard",
            'Custom logo & branding',
            'WhatsApp receipts',
            'Priority support'
        ]
    },
    {
        id: 'growth',
        name: 'Growth',
        price: 149,
        description: 'Everything you need to grow your restaurant.',
        isPopular: true,
        features: [
            'Up to 50 menu items',
            'Up to 8 QR codes',
            'Order management system',
            "Basic Analytics (Today's stats)",
            'Up to 3 active promo codes',
            'Custom logo & branding'
        ],
        notIncluded: [
            "Chef's Picks billboard",
            'WhatsApp receipts',
            'Priority support'
        ]
    },
    {
        id: 'pro',
        name: 'Pro',
        price: 199,
        description: 'Advanced features for established restaurants.',
        features: [
            'Unlimited menu items',
            'Unlimited QR codes',
            'Order management system',
            'Full Analytics (Charts & trends)',
            'Unlimited active promo codes',
            "Chef's Picks billboard",
            'Custom logo & branding',
            'WhatsApp receipts',
            'Priority support'
        ],
        notIncluded: []
    }
];

export default function SubscriptionPage() {
    const navigate = useNavigate();
    const [loadingId, setLoadingId] = useState(null);
    const [errorDialog, setErrorDialog] = useState({ isOpen: false, title: '', message: '' });
    const [currentPlan, setCurrentPlan] = useState(null);

    useEffect(() => {
        const fetchPlan = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;
            const { data: rest } = await supabase.from('restaurants').select('plan').eq('owner_id', user.id).single();
            if (rest && rest.plan) setCurrentPlan(rest.plan);
        };
        fetchPlan();
    }, []);

    const currentTier = currentPlan ? { starter: 1, growth: 2, pro: 3 }[currentPlan] : 0;

    const handleSelectPlan = async (planId) => {
        setLoadingId(planId);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("You must be logged in to select a plan.");

            // Directly update the restaurant's plan bypassing payment gateway
            const { error: updateErr } = await supabase
                .from('restaurants')
                .update({ plan: planId })
                .eq('owner_id', user.id);

            if (updateErr) throw updateErr;

            // Redirect to dashboard
            navigate('/dashboard');

        } catch (err) {
            console.error(err);
            setErrorDialog({
                isOpen: true,
                title: 'Activation Failed',
                message: err.message || 'Could not activate plan. Please try again.'
            });
        } finally {
            setLoadingId(null);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h1 className="text-4xl font-black text-charcoal tracking-tight sm:text-5xl mb-4">
                        Choose Your Plan
                    </h1>
                    <p className="text-lg text-slate-500">
                        Unlock powerful features to manage and scale your restaurant. Upgrade or downgrade at any time.
                    </p>
                    <button
                        onClick={async () => {
                            await supabase.auth.signOut();
                            navigate('/login', { replace: true });
                        }}
                        className="mt-4 text-sm text-slate-400 hover:text-red-500 font-medium underline transition-colors"
                    >
                        Sign out instead
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
                    {PLANS.map((plan) => {
                        const isLowerTier = currentTier > { starter: 1, growth: 2, pro: 3 }[plan.id];
                        return (
                        <div
                            key={plan.id}
                            className={`relative bg-white rounded-3xl p-8 flex flex-col h-full shadow-xl transition-transform duration-300 hover:-translate-y-2
                            ${plan.isPopular ? 'border-2 border-primary ring-4 ring-primary/10' : 'border border-slate-100'}
                            ${isLowerTier ? 'opacity-50 grayscale-[50%]' : ''}`}
                        >
                            {plan.isPopular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-charcoal font-black text-xs uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-6">
                                <h2 className="text-2xl font-black text-charcoal">{plan.name}</h2>
                                <p className="text-slate-500 text-sm mt-2 min-h-[40px]">{plan.description}</p>
                            </div>

                            <div className="mb-8 flex items-baseline text-charcoal">
                                <span className="text-5xl font-black tracking-tight">₹{plan.price}</span>
                                <span className="text-slate-500 ml-1 font-medium">/month</span>
                            </div>

                            <button
                                onClick={() => handleSelectPlan(plan.id)}
                                disabled={loadingId !== null || currentPlan === plan.id || isLowerTier}
                                className={`w-full py-4 rounded-xl font-bold text-sm tracking-wide transition-all mb-8 shadow-sm flex items-center justify-center gap-2
                                ${currentPlan === plan.id || isLowerTier
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border-2 border-slate-200' 
                                    : plan.isPopular
                                        ? 'bg-charcoal text-white hover:bg-slate-800 hover:shadow-md'
                                        : 'bg-primary text-charcoal hover:bg-[#F0C900] hover:shadow-md'}
                                ${loadingId === plan.id ? 'opacity-80 cursor-wait' : ''}`}
                            >
                                {loadingId === plan.id ? (
                                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                ) : currentPlan === plan.id ? (
                                    'Current Plan'
                                ) : isLowerTier ? (
                                    'Lower Tier'
                                ) : (
                                    'Select Plan'
                                )}
                            </button>

                            <div className="flex-1 space-y-4">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-green-500 text-xl shrink-0">check_circle</span>
                                        <span className="text-sm font-medium text-slate-700">{feature}</span>
                                    </div>
                                ))}
                                {plan.notIncluded.map((feature, i) => (
                                    <div key={`not-${i}`} className="flex items-start gap-3 opacity-40">
                                        <span className="material-symbols-outlined text-slate-400 text-xl shrink-0">cancel</span>
                                        <span className="text-sm font-medium text-slate-500 line-through">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        );
                    })}
                </div>
            </div>

            <ErrorDialog
                isOpen={errorDialog.isOpen}
                title={errorDialog.title}
                message={errorDialog.message}
                onClose={() => setErrorDialog({ ...errorDialog, isOpen: false })}
            />
        </div>
    );
}
