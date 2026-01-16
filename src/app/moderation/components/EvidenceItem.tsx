'use client'

import { useState } from 'react'
import { FileText, Video, ExternalLink, ImageOff } from 'lucide-react'

interface EvidenceItemProps {
    url: string
    index: number
    size?: 'sm' | 'md'
}

function getFileType(url: string): 'image' | 'pdf' | 'video' | 'unknown' {
    const lowerUrl = url.toLowerCase()
    
    // Check for image extensions
    if (/\.(jpg|jpeg|png|gif|webp|bmp|svg)(\?|$)/i.test(lowerUrl)) {
        return 'image'
    }
    
    // Check for PDF
    if (/\.pdf(\?|$)/i.test(lowerUrl)) {
        return 'pdf'
    }
    
    // Check for video
    if (/\.(mp4|webm|mov|avi|mkv)(\?|$)/i.test(lowerUrl)) {
        return 'video'
    }
    
    // Default to image for URLs without clear extensions (e.g., S3 signed URLs)
    return 'image'
}

export default function EvidenceItem({ url, index, size = 'sm' }: EvidenceItemProps) {
    const [imageFailed, setImageFailed] = useState(false)
    const fileType = getFileType(url)
    const sizeClasses = size === 'sm' ? 'w-16 h-16' : 'w-24 h-24'
    
    if (fileType === 'image') {
        // Show fallback icon if image fails to load
        if (imageFailed) {
            return (
                <a
                    href={url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={`${sizeClasses} bg-slate-700 rounded flex items-center justify-center hover:bg-slate-600 transition-colors`}
                >
                    <ImageOff className='w-6 h-6 text-slate-400' />
                </a>
            )
        }
        
        return (
            <a
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className={`${sizeClasses} bg-slate-700 rounded overflow-hidden hover:opacity-80 transition-opacity`}
            >
                {/* eslint-disable-next-line @next/next/no-img-element -- Need onError handler for evidence fallback */}
                <img
                    src={url}
                    alt={`Evidence ${index + 1}`}
                    className='w-full h-full object-cover'
                    onError={() => setImageFailed(true)}
                />
            </a>
        )
    }
    
    if (fileType === 'pdf') {
        return (
            <a
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className={`${sizeClasses} bg-slate-700 rounded flex flex-col items-center justify-center gap-1 hover:bg-slate-600 transition-colors`}
            >
                <FileText className='w-6 h-6 text-red-400' />
                <span className='text-[10px] text-slate-400'>PDF</span>
            </a>
        )
    }
    
    if (fileType === 'video') {
        return (
            <a
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className={`${sizeClasses} bg-slate-700 rounded flex flex-col items-center justify-center gap-1 hover:bg-slate-600 transition-colors`}
            >
                <Video className='w-6 h-6 text-blue-400' />
                <span className='text-[10px] text-slate-400'>Video</span>
            </a>
        )
    }
    
    // Unknown type - show generic file link
    return (
        <a
            href={url}
            target='_blank'
            rel='noopener noreferrer'
            className={`${sizeClasses} bg-slate-700 rounded flex flex-col items-center justify-center gap-1 hover:bg-slate-600 transition-colors`}
        >
            <ExternalLink className='w-6 h-6 text-slate-400' />
            <span className='text-[10px] text-slate-400'>File</span>
        </a>
    )
}

interface EvidenceGridProps {
    urls: string[]
    maxVisible?: number
    size?: 'sm' | 'md'
}

export function EvidenceGrid({ urls, maxVisible = 4, size = 'sm' }: EvidenceGridProps) {
    if (urls.length === 0) return null
    
    const visibleUrls = urls.slice(0, maxVisible)
    const remaining = urls.length - maxVisible
    const sizeClasses = size === 'sm' ? 'w-16 h-16' : 'w-24 h-24'
    
    return (
        <div className='flex gap-2 flex-wrap'>
            {visibleUrls.map((url, idx) => (
                <EvidenceItem key={idx} url={url} index={idx} size={size} />
            ))}
            {remaining > 0 && (
                <div className={`${sizeClasses} bg-slate-700 rounded flex items-center justify-center`}>
                    <span className='text-xs text-slate-400'>+{remaining}</span>
                </div>
            )}
        </div>
    )
}
