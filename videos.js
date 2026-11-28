/* ===== CẤU HÌNH NGUỒN VIDEO ===== */

/* 1) PEERTUBE - mạng video mở, KHÔNG cần khóa. Thêm/bớt máy chủ tùy ý.
      Để trống [] nếu muốn tắt. */
var PEERTUBE_HOSTS=["framatube.org","tilvids.com","peertube.tv"];

/* 2) NASA - video không gian, KHÔNG cần khóa. Đổi thành false để tắt. */
var USE_NASA=true;

/* 3) PEXELS - video dọc đẹp, cần khóa miễn phí tại pexels.com/api
      Dán khóa vào giữa hai dấu nháy. Để trống thì bỏ qua nguồn này. */
var PEXELS_KEY="";
var PEXELS_TOPICS=["nature","city night","food","travel","dance","animals","sports","art"];

/* 4) DỰ PHÒNG: chỉ dùng khi mọi nguồn online ở trên đều lỗi */
var VIDEOS=[
{src:"https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4",user:"@bigbuck",cap:"Big Buck Bunny 720p",likes:12840},
{src:"https://www.w3schools.com/html/mov_bbb.mp4",user:"@w3schools",cap:"Video mẫu từ w3schools",likes:20931}
];
