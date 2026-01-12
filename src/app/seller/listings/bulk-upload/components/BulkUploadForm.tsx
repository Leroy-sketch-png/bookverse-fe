'use client'

import { Button } from '@/components/ui/button'
import { LoadingButton } from '@/components/ui/loading-button'
import { useBulkUploadBooks } from '@/hooks/use-seller'
import { BulkBookUploadDto } from '@/lib/@types'
import { formatCurrency } from '@/lib/utils'
import { AlertCircle, CheckCircle, Upload, XCircle } from 'lucide-react'
import Papa from 'papaparse'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { z } from 'zod'

const categories = [
	'fiction',
	'non_fiction',
	'science',
	'history',
	'technology',
	'arts',
	'business',
	'self_help',
	'children',
	'young_adult',
]

const conditions = ['new', 'like_new', 'very_good', 'good', 'acceptable']

const bookRowSchema = z.object({
	title: z.string().min(1, 'Title required').max(200),
	author: z.string().min(1, 'Author required').max(100),
	isbn: z.string().max(13).optional().or(z.literal('')),
	publisher: z.string().min(1, 'Publisher required').max(100),
	publishYear: z.coerce.number().int().min(1800).max(new Date().getFullYear()),
	category: z.enum(categories as [string, ...string[]]),
	condition: z.enum(conditions as [string, ...string[]]),
	price: z.coerce.number().positive().max(10000),
	stock: z.coerce.number().int().positive().max(10000),
	description: z.string().min(20, 'Min 20 chars').max(2000),
})

type BookRow = z.infer<typeof bookRowSchema>

interface ParsedRow {
	rowNumber: number
	data: Partial<BookRow>
	errors: string[]
	isValid: boolean
}

export default function BulkUploadForm() {
	const [file, setFile] = useState<File | null>(null)
	const [parsedRows, setParsedRows] = useState<ParsedRow[]>([])
	const { mutate: uploadBooks, isPending } = useBulkUploadBooks()

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFile = e.target.files?.[0]
		if (!selectedFile) return

		if (!selectedFile.name.endsWith('.csv')) {
			toast.error('Please upload a CSV file')
			return
		}

		if (selectedFile.size > 5 * 1024 * 1024) {
			// 5MB limit
			toast.error('File size must be less than 5MB')
			return
		}

		setFile(selectedFile)
		parseCSV(selectedFile)
	}

	const parseCSV = (file: File) => {
		Papa.parse<string[]>(file, {
			skipEmptyLines: true,
			complete: result => {
				const { data, errors } = result

				if (errors.length > 0) {
					toast.error(`CSV parsing error: ${errors[0].message}`)
					return
				}

				if (data.length === 0) {
					toast.error('CSV file is empty')
					return
				}

				// Skip header row
				const dataRows = data.slice(1)

				if (dataRows.length === 0) {
					toast.error('No data rows found in CSV')
					return
				}

				if (dataRows.length > 100) {
					toast.error('Maximum 100 rows allowed per upload')
					return
				}

				const parsed: ParsedRow[] = dataRows.map((values, index) => {
					// Papa Parse properly handles quoted fields with commas
					const rowData: Partial<BookRow> = {
						title: values[0]?.trim(),
						author: values[1]?.trim(),
						isbn: values[2]?.trim(),
						publisher: values[3]?.trim(),
						publishYear: parseInt(values[4]?.trim() || '0'),
						category: values[5]?.trim(),
						condition: values[6]?.trim(),
						price: parseFloat(values[7]?.trim() || '0'),
						stock: parseInt(values[8]?.trim() || '0'),
						description: values[9]?.trim(),
					}

					const rowErrors: string[] = []

					try {
						bookRowSchema.parse(rowData)
					} catch (error) {
						if (error instanceof z.ZodError) {
							error.issues.forEach((err: z.ZodIssue) => {
								rowErrors.push(`${err.path.join('.')}: ${err.message}`)
							})
						}
					}

					return {
						rowNumber: index + 2, // +2 because header is row 1
						data: rowData,
						errors: rowErrors,
						isValid: rowErrors.length === 0,
					}
				})

				setParsedRows(parsed)
			},
			error: (error: Error) => {
				toast.error(`Error reading file: ${error.message}`)
			},
		})
	}

	const handleUpload = async () => {
		const validRows = parsedRows.filter(row => row.isValid)

		if (validRows.length === 0) {
			toast.error('No valid rows to upload. Please fix errors first.')
			return
		}

		const books: BulkBookUploadDto[] = validRows.map(row => ({
			title: row.data.title!,
			author: row.data.author!,
			isbn: row.data.isbn,
			publisher: row.data.publisher!,
			publishYear: row.data.publishYear!,
			category: row.data.category!,
			// Convert condition to uppercase for backend BookCondition enum
			condition: row.data.condition!.toUpperCase(),
			price: row.data.price!,
			stock: row.data.stock!,
			description: row.data.description!,
		}))

		uploadBooks(books, {
			onSuccess: () => {
				// Reset form after success
				setFile(null)
				setParsedRows([])
			},
		})
	}

	const validCount = parsedRows.filter(r => r.isValid).length
	const errorCount = parsedRows.filter(r => !r.isValid).length

	return (
		<div className='space-y-6'>
			{/* File Upload */}
			<div className='bg-card rounded-lg shadow-sm border border-border p-6'>
				<h2 className='text-lg font-semibold mb-4'>1. Upload CSV File</h2>

				{!file ? (
					<div className='border-2 border-dashed border-border rounded-lg p-12 text-center'>
						<input
							type='file'
							id='csv-upload'
							accept='.csv'
							onChange={handleFileChange}
							className='hidden'
						/>
						<label
							htmlFor='csv-upload'
							className='cursor-pointer flex flex-col items-center gap-3'
						>
							<Upload className='h-16 w-16 text-muted-foreground' />
							<div>
								<p className='font-medium text-foreground'>
									Click to upload CSV file
								</p>
								<p className='text-sm text-muted-foreground mt-1'>
									Max 100 rows, up to 5MB
								</p>
							</div>
						</label>
					</div>
				) : (
					<div className='flex items-center justify-between bg-muted p-4 rounded-lg'>
						<div>
							<p className='font-medium text-foreground'>{file.name}</p>
							<p className='text-sm text-muted-foreground'>
								{(file.size / 1024).toFixed(2)} KB
							</p>
						</div>
						<Button
							variant='outline'
							size='sm'
							onClick={() => {
								setFile(null)
								setParsedRows([])
							}}
						>
							Remove
						</Button>
					</div>
				)}
			</div>

			{/* Preview & Validation */}
			{parsedRows.length > 0 && (
				<div className='bg-card rounded-lg shadow-sm border border-border p-6'>
					<h2 className='text-lg font-semibold mb-4'>
						2. Review & Validate ({parsedRows.length} rows)
					</h2>

					{/* Summary Stats */}
					<div className='grid grid-cols-3 gap-4 mb-6'>
						<div className='bg-muted p-4 rounded-lg text-center'>
							<p className='text-sm text-muted-foreground'>Total Rows</p>
							<p className='text-2xl font-bold text-foreground'>
								{parsedRows.length}
							</p>
						</div>
						<div className='bg-green-50 p-4 rounded-lg text-center'>
							<CheckCircle className='h-6 w-6 text-green-600 mx-auto mb-1' />
							<p className='text-sm text-green-700'>Valid</p>
							<p className='text-2xl font-bold text-green-800'>{validCount}</p>
						</div>
						<div className='bg-red-50 p-4 rounded-lg text-center'>
							<XCircle className='h-6 w-6 text-red-600 mx-auto mb-1' />
							<p className='text-sm text-red-700'>Errors</p>
							<p className='text-2xl font-bold text-red-800'>{errorCount}</p>
						</div>
					</div>

					{/* Table Preview */}
					<div className='overflow-x-auto max-h-96 border rounded-lg'>
						<table className='w-full text-sm'>
							<thead className='bg-muted sticky top-0'>
								<tr>
									<th className='px-3 py-2 text-left'>#</th>
									<th className='px-3 py-2 text-left'>Title</th>
									<th className='px-3 py-2 text-left'>Author</th>
									<th className='px-3 py-2 text-left'>Price</th>
									<th className='px-3 py-2 text-left'>Stock</th>
									<th className='px-3 py-2 text-left'>Status</th>
								</tr>
							</thead>
							<tbody>
								{parsedRows.map(row => (
									<tr
										key={row.rowNumber}
										className={`border-t ${!row.isValid ? 'bg-red-50' : ''}`}
									>
										<td className='px-3 py-2'>{row.rowNumber}</td>
										<td className='px-3 py-2'>{row.data.title}</td>
										<td className='px-3 py-2'>{row.data.author}</td>
										<td className='px-3 py-2'>{formatCurrency(row.data.price)}</td>
										<td className='px-3 py-2'>{row.data.stock}</td>
										<td className='px-3 py-2'>
											{row.isValid ? (
												<CheckCircle className='h-4 w-4 text-green-600' />
											) : (
												<div className='group relative'>
													<AlertCircle className='h-4 w-4 text-red-600 cursor-help' />
													<div className='hidden group-hover:block absolute z-10 bg-foreground text-background text-xs rounded p-2 -top-2 left-6 w-64'>
														{row.errors.join(', ')}
													</div>
												</div>
											)}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			)}

			{/* Upload Button */}
			{parsedRows.length > 0 && (
				<div className='bg-card rounded-lg shadow-sm border border-border p-6'>
					<h2 className='text-lg font-semibold mb-4'>3. Create Listings</h2>

					{errorCount > 0 && (
						<div className='bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4'>
							<p className='text-sm text-yellow-800'>
								<strong>Warning:</strong> {errorCount} row(s) have errors and
								will be skipped. Only {validCount} valid listings will be
								created.
							</p>
						</div>
					)}

					<div className='flex gap-3'>
						<Button
							variant='outline'
							onClick={() => {
								setFile(null)
								setParsedRows([])
							}}
							className='flex-1'
						>
							Cancel
						</Button>
						{isPending ? (
							<LoadingButton
								text={`Uploading ${validCount} books...`}
								className='flex-1'
							/>
						) : (
							<Button
								onClick={handleUpload}
								disabled={validCount === 0}
								className='flex-1'
							>
								Upload {validCount} Book{validCount !== 1 ? 's' : ''}
							</Button>
						)}
					</div>
				</div>
			)}
		</div>
	)
}
