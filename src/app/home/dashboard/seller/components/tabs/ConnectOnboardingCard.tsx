'use client'

import { useConnectStatus, useStartConnectOnboarding, useConnectDashboard } from '@/hooks/use-subscription'
import { Building2, ExternalLink, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function ConnectOnboardingCard() {
    const { data: status, isLoading } = useConnectStatus()
    const startOnboarding = useStartConnectOnboarding()
    const openDashboard = useConnectDashboard()

    if (isLoading) {
        return (
            <Card className="border-amber-200 bg-amber-50">
                <CardContent className="py-6">
                    <div className="flex items-center justify-center">
                        <Loader2 className="w-6 h-6 animate-spin text-amber-600" />
                    </div>
                </CardContent>
            </Card>
        )
    }

    // Fully onboarded - show success + dashboard link
    if (status?.onboardingComplete && status?.chargesEnabled && status?.payoutsEnabled) {
        return (
            <Card className="border-emerald-200 bg-emerald-50">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-emerald-800 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Stripe Connect Active
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-emerald-700 mb-3">
                        Your payout account is fully set up. Payments will be deposited directly to your bank.
                    </p>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openDashboard.mutate()}
                        disabled={openDashboard.isPending}
                        className="border-emerald-300 text-emerald-700 hover:bg-emerald-100"
                    >
                        {openDashboard.isPending ? (
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : (
                            <ExternalLink className="w-4 h-4 mr-2" />
                        )}
                        View Stripe Dashboard
                    </Button>
                </CardContent>
            </Card>
        )
    }

    // Partially onboarded - needs to complete
    if (status?.hasAccount && !status?.onboardingComplete) {
        return (
            <Card className="border-amber-200 bg-amber-50">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-amber-800 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Complete Your Payout Setup
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-amber-700 mb-3">
                        Your Stripe Connect account was started but not completed. 
                        Finish setup to receive payouts.
                    </p>
                    <Button
                        onClick={() => startOnboarding.mutate()}
                        disabled={startOnboarding.isPending}
                        className="bg-amber-600 hover:bg-amber-700"
                    >
                        {startOnboarding.isPending ? (
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : (
                            <ExternalLink className="w-4 h-4 mr-2" />
                        )}
                        Continue Setup
                    </Button>
                </CardContent>
            </Card>
        )
    }

    // Not onboarded - show setup prompt
    return (
        <Card className="border-burgundy-200 bg-burgundy-50">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-burgundy-800 flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    Set Up Payouts
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-burgundy-700 mb-3">
                    Connect your bank account to receive payouts directly via Stripe. 
                    This is required to withdraw your earnings.
                </p>
                <ul className="text-xs text-burgundy-600 space-y-1 mb-4">
                    <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Direct bank deposits
                    </li>
                    <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Fast 2-3 day transfers
                    </li>
                    <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Secure & encrypted
                    </li>
                </ul>
                <Button
                    onClick={() => startOnboarding.mutate()}
                    disabled={startOnboarding.isPending}
                    className="bg-burgundy-600 hover:bg-burgundy-700"
                >
                    {startOnboarding.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                        <Building2 className="w-4 h-4 mr-2" />
                    )}
                    Connect Bank Account
                </Button>
            </CardContent>
        </Card>
    )
}
