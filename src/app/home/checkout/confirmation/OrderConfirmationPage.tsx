'use client';
export const dynamic = 'force-dynamic';
import {
    ArrowLeftIcon,
    CheckCircleIcon,
    TruckIcon,
    PackageIcon,
    ReceiptIcon,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

interface OrderItem {
    name: string;
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    date: string;
    total: number;
    items: OrderItem[];
    shipping: {
        estimatedDelivery: string;
        address: string;
    };
}

export default function OrderConfirmationPage() {
    const [order, setOrder] = useState<Order | null>(null);
    const searchParams = useSearchParams();
    const router = useRouter();

    useEffect(() => {
        // chỉ chạy client-side
        const sessionId = searchParams.get('session_id');
        if (!sessionId) {
            router.replace('/home/dashboard');
            return;
        }

        // fake fetch order
        const timer = setTimeout(() => {
            setOrder({
                id: 'BV-12345',
                date: 'September 7, 2025',
                total: 680000,
                items: [
                    { name: 'The Psychology of Money', quantity: 1, price: 210000 },
                    { name: 'The Midnight Library', quantity: 1, price: 180000 },
                    { name: 'Atomic Habits', quantity: 1, price: 250000 },
                ],
                shipping: {
                    estimatedDelivery: 'September 10–12, 2025',
                    address: '123 Main St, Ho Chi Minh City',
                },
            });
        }, 500);

        return () => clearTimeout(timer);
    }, [searchParams, router]);

    if (!order) {
        return (
            <div className='min-h-screen flex items-center justify-center'>
                <div className='animate-spin h-10 w-10 rounded-full border-b-2 border-indigo-600' />
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-gray-50 py-10'>
            <div className='max-w-3xl mx-auto px-4'>
                {/* Back button */}
                <Link
                    href='/home/dashboard'
                    className='mb-4 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 md:hidden'
                >
                    <ArrowLeftIcon className='w-4 h-4' />
                    Back to shop
                </Link>

                {/* Main container */}
                <div className='bg-white rounded-2xl shadow-sm overflow-hidden'>
                    <div className='p-8 text-center'>
                        <div className='mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100'>
                            <CheckCircleIcon className='h-10 w-10 text-green-600' />
                        </div>
                        <h1 className='text-2xl font-bold text-gray-900'>
                            Payment Successful 🎉
                        </h1>
                        <p className='mt-1 text-gray-600'>
                            Order <span className='font-medium'>#{order.id}</span> has been
                            placed
                        </p>
                        <p className='mt-2 text-sm text-gray-500'>
                            A confirmation email has been sent. You’ll be notified once
                            shipped.
                        </p>
                    </div>

                    <hr />

                    {/* Order Summary */}
                    <div className='p-6 space-y-4'>
                        <h2 className='flex items-center gap-2 text-lg font-semibold mb-4'>
                            <ReceiptIcon className='w-5 h-5 text-indigo-600' />
                            Order Summary
                        </h2>
                        <div className='flex justify-between text-sm text-gray-600'>
                            <span>Order date</span>
                            <span>{order.date}</span>
                        </div>
                        <div className='flex justify-between text-sm text-gray-600'>
                            <span>Payment method</span>
                            <span className='font-medium text-gray-800'>Visa •••• 4242</span>
                        </div>
                        <div className='flex justify-between text-sm'>
                            <span className='text-gray-600'>Payment status</span>
                            <span className='inline-flex items-center rounded-full bg-green-100 px-3 py-0.5 text-xs font-semibold text-green-700'>
                                Paid
                            </span>
                        </div>
                        <hr />
                        <div className='flex justify-between text-base font-semibold'>
                            <span>Total</span>
                            <span className='text-indigo-600'>
                                ₫{order.total.toLocaleString()}
                            </span>
                        </div>
                    </div>

                    <hr />

                    {/* Shipping */}
                    <div className='p-6'>
                        <h2 className='flex items-center gap-2 text-lg font-semibold mb-3'>
                            <TruckIcon className='w-5 h-5 text-indigo-600' />
                            Shipping Information
                        </h2>
                        <p className='text-sm text-gray-600 mb-1'>
                            <strong>Estimated delivery:</strong>{' '}
                            {order.shipping.estimatedDelivery}
                        </p>
                        <p className='text-sm text-gray-600'>
                            <strong>Address:</strong> {order.shipping.address}
                        </p>
                    </div>

                    <hr />

                    {/* Items */}
                    <div className='p-6'>
                        <h2 className='flex items-center gap-2 text-lg font-semibold mb-4'>
                            <PackageIcon className='w-5 h-5 text-indigo-600' />
                            Items Ordered
                        </h2>
                        <ul className='divide-y'>
                            {order.items.map((item, i) => (
                                <li key={i} className='py-3 flex justify-between text-sm'>
                                    <span className='text-gray-700'>
                                        {item.name} × {item.quantity}
                                    </span>
                                    <span className='font-medium'>
                                        ₫{item.price.toLocaleString()}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <hr />

                    {/* Actions */}
                    <div className='p-6 flex flex-col sm:flex-row gap-4'>
                        <Link
                            href='/account/orders'
                            className='flex-1 text-center rounded-lg bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-700'
                        >
                            Track Order
                        </Link>
                        <Link
                            href='/home/dashboard'
                            className='flex-1 text-center rounded-lg border border-indigo-600 px-6 py-3 font-semibold text-indigo-600 hover:bg-indigo-50'
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}