export const THEME = {
  bg: '#0b0810',
  neon: '#ff2d87',
  neonDeep: '#c4126a',
  lavender: '#d9cfff',
  lavenderMid: '#a58cff',
  lavenderDeep: '#7b5cff',
  ink: '#f6f3fb',
  sans: '"Work Sans", "Liberation Sans", sans-serif',
  serif: '"Lora", Georgia, serif',
  display: '"Big Shoulders", "Liberation Sans Narrow", sans-serif',
};

export const TIMING = {
  pageGapMs: 250,     // khoảng lặng >= 250ms => sang trang chữ mới
  maxWordsPerPage: 9, // trang dài hơn sẽ tự cắt
  enterFrames: 9,     // thời gian 1 từ "hiện hình"
  exitFrames: 8,      // thời gian cả trang trượt đi
  holdAfterMs: 700,   // giữ trang sau từ cuối nếu người nói còn nghỉ lâu
  tailSec: 1.4,       // giữ khung cuối sau từ cuối cùng (thời lượng video = từ cuối + tailSec)
};

export const LAYOUT = {
  textCenterOffset: 560, // đẩy khối chữ xuống vùng ngực (né mặt)
  textMaxWidth: 900,
  smallSize: 64,
  keyMaxSize: 190,
  depthTop: 590,         // vị trí chữ khổng lồ phía sau đầu
};
