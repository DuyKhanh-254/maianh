export type Assignment = {
  id: number
  title: string
  shortTitle: string
  reportTitle: string
  description: string
  objective: string
  lesson: string
  skills: string[]
  pages: number
}

export const assignments: Assignment[] = [
  {
    id: 1,
    title: 'Bài 1 - Bài tập 1 của mục 1.4: Thao tác cơ bản với tệp tin và thư mục',
    shortTitle: 'Tệp tin và thư mục',
    reportTitle: 'Tổ chức dữ liệu học tập có hệ thống',
    description: 'Trình bày cấu trúc thư mục tối ưu và quy tắc đặt tên tệp đã thiết lập, kèm ảnh chụp minh họa.',
    objective: 'Làm chủ thao tác tệp, thư mục và hình thành thói quen lưu trữ dữ liệu khoa học.',
    lesson: 'Một hệ thống lưu trữ rõ ràng giúp mình giảm thời gian tìm kiếm, hạn chế nhầm phiên bản và làm việc chủ động hơn.',
    skills: ['Quản lý dữ liệu', 'Tổ chức tệp', 'An toàn số'],
    pages: 15,
  },
  {
    id: 2,
    title: 'Bài 2 - Bài tập 2 của mục 2.4: Tìm kiếm và đánh giá thông tin học thuật',
    shortTitle: 'Nguồn tin học thuật',
    reportTitle: 'Chuyển đổi số và hiệu quả của SMEs Việt Nam',
    description: 'Trình bày kết quả tìm kiếm học thuật bằng toán tử nâng cao và bảng đánh giá nguồn tin đã thực hiện.',
    objective: 'Tổng hợp, đối chiếu và đánh giá nguồn về tác động của chuyển đổi số đến doanh nghiệp nhỏ và vừa.',
    lesson: 'Nguồn tin có giá trị cần được xem xét cả độ tin cậy, phương pháp, tính cập nhật và mức độ phù hợp với câu hỏi nghiên cứu.',
    skills: ['Tìm kiếm nâng cao', 'Đánh giá nguồn', 'Tư duy kinh tế'],
    pages: 4,
  },
  {
    id: 3,
    title: 'Bài 3 - Bài tập 2 của mục 3.4: Viết Prompt hiệu quả cho các tác vụ học tập',
    shortTitle: 'Prompt cho kinh tế',
    reportTitle: 'Thử nghiệm mô hình ngôn ngữ lớn',
    description: 'So sánh Prompt ban đầu, Prompt cải tiến và kết quả đầu ra từ AI trong học tập Kinh tế quốc tế.',
    objective: 'Kiểm chứng tác động của bối cảnh, vai trò, định dạng và tiêu chí chất lượng đến câu trả lời của AI.',
    lesson: 'Prompt hiệu quả cần mục tiêu rõ, dữ liệu đầu vào đủ và tiêu chí kiểm tra cụ thể. Đầu ra tốt vẫn cần người học đánh giá.',
    skills: ['Prompt engineering', 'Phân tích đầu ra', 'Học tập với AI'],
    pages: 15,
  },
  {
    id: 4,
    title: 'Bài 4 - Bài tập 3 của mục 4.4: Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
    shortTitle: 'Cộng tác trực tuyến',
    reportTitle: 'Workshop kỹ năng mềm cho sinh viên',
    description: 'Minh chứng quá trình quản lý dự án và phối hợp nhóm bằng Trello, Google Docs, Drive, Meet, Zalo và Canva.',
    objective: 'Phân công minh bạch, theo dõi tiến độ và đồng sáng tạo một workshop trực tuyến dành cho sinh viên năm nhất.',
    lesson: 'Công cụ chỉ hiệu quả khi nhóm thống nhất trách nhiệm, thời hạn và cách phản hồi. Giao tiếp rõ ràng giữ dự án đi đúng hướng.',
    skills: ['Quản trị dự án', 'Làm việc nhóm', 'Giao tiếp số'],
    pages: 5,
  },
  {
    id: 5,
    title: 'Bài 5 - Bài tập 2 của mục 5.4: Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    shortTitle: 'AI tạo sinh',
    reportTitle: 'Infographic thương mại điện tử và SMEs',
    description: 'Trưng bày sản phẩm số hoàn thiện được xây dựng bằng ChatGPT, DALL-E và Canva AI.',
    objective: 'Kết hợp nhiều công cụ AI để nghiên cứu, tạo hình và hoàn thiện infographic về thương mại điện tử.',
    lesson: 'AI giúp mở rộng ý tưởng và rút ngắn thời gian sản xuất. Chất lượng cuối cùng phụ thuộc vào lựa chọn và biên tập của con người.',
    skills: ['Sáng tạo nội dung', 'Thiết kế thông tin', 'Phối hợp AI'],
    pages: 12,
  },
  {
    id: 6,
    title: 'Bài 6 - Bài tập 4 của mục 6.4: Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
    shortTitle: 'AI có trách nhiệm',
    reportTitle: 'AI tạo sinh và năng lực cạnh tranh xuất khẩu',
    description: 'Trình bày bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm dựa trên nghiên cứu đã thực hiện.',
    objective: 'Sử dụng ChatGPT như trợ lý nghiên cứu, kiểm tra nguồn và giữ quyền quyết định học thuật ở người học.',
    lesson: 'Minh bạch, kiểm chứng và chịu trách nhiệm là ba nguyên tắc giúp AI hỗ trợ học tập mà không làm mất liêm chính học thuật.',
    skills: ['Liêm chính học thuật', 'Đạo đức AI', 'Kiểm chứng nguồn'],
    pages: 15,
  },
]
