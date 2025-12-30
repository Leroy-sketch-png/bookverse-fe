export interface Author {
	id: number // ID duy nhất của tác giả
	name: string // Tên tác giả
	avatar: string // Ảnh đại diện
	bio?: string // Tiểu sử ngắn
	position?: string // Vai trò/Thể loại viết
	booksCount: number // Số lượng sách đã xuất bản
	mainGenre?: string // Thể loại chính tác giả thường viết
	awards?: string[] // Các giải thưởng (nếu có)
	nationality?: string // Quốc tịch
	dob?: string // Ngày sinh, ISO string
	website?: string // Trang web hoặc blog cá nhân
}
