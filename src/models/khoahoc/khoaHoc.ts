export interface KhóaHọc {
    id: string;
    tenKhóaHọc: string;
    giảngViên: string;
    sốLượngHọcViên: number;
    trạngTháiKhóaHọc: 'Đang mở' | 'Tạm dừng' | 'Đã kết thúc';
    moTaKhóaHọc: string;
    trạngThái: 'Hoạt động' | 'Không hoạt động';
  }