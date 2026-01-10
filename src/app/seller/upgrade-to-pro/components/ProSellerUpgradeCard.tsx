'use client'

import { useUpgradeToProSeller, useSubscriptionStatus } from '@/hooks/use-subscription'
import { CreditCard, Crown, Loader2, CheckCircle2 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

const PRO_MONTHLY_PRICE = 699000 // VND

interface ProSellerUpgradeCardProps {
    onUpgradeStarted?: () => void
}

export default function ProSellerUpgradeCard({ onUpgradeStarted }: ProSellerUpgradeCardProps) {
    const { data: subscriptionStatus, isLoading: statusLoading } = useSubscriptionStatus()
    const upgradeMutation = useUpgradeToProSeller()

    const handleUpgrade = async () => {
        onUpgradeStarted?.()
        await upgradeMutation.mutateAsync()
    }

    const isLoading = statusLoading || upgradeMutation.isPending

    // Already PRO
    if (subscriptionStatus?.isPro) {
        return (
            <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                    You&apos;re Already PRO! 🎉
                </h3>
                <p className="text-slate-600">
                    Enjoy your premium seller features and reduced commission rates.
                </p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Pricing Card */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-200">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                        <Crown className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-slate-800">PRO Seller</h3>
                        <p className="text-sm text-slate-600">Monthly subscription</p>
                    </div>
                </div>

                <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-slate-800">
                            {formatCurrency(PRO_MONTHLY_PRICE)}
                        </span>
                        <span className="text-slate-500">/month</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">
                        Cancel anytime. Billed monthly via Stripe.
                    </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">
                            <strong>5% commission rate</strong> (vs 10% standard)
                        </span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">PRO badge on all listings</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">Bulk CSV upload (100+ books)</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">Create time-limited promotions</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">Advanced analytics dashboard</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">Priority customer support</span>
                    </li>
                </ul>

                {/* Upgrade Button */}
                <button
                    onClick={handleUpgrade}
                    disabled={isLoading}
                    className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors flex items-center justify-center gap-2 ${
                        isLoading
                            ? 'bg-orange-400 cursor-not-allowed'
                            : 'bg-orange-500 hover:bg-orange-600'
                    }`}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Redirecting to Checkout...
                        </>
                    ) : (
                        <>
                            <CreditCard className="w-5 h-5" />
                            Upgrade to PRO
                        </>
                    )}
                </button>

                <p className="text-xs text-slate-500 text-center mt-3">
                    You&apos;ll be redirected to Stripe&apos;s secure checkout
                </p>
            </div>

            {/* Security Note */}
            <div className="flex items-center gap-2 text-sm text-slate-500 justify-center">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span>Secure payment powered by Stripe</span>
            </div>
        </div>
    )
}
