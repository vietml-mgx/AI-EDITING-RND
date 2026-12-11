# Handoff cho SOUND LAB: điểm đồng bộ âm thanh của bộ test gu keyframe v1

- Từ: MOTION LAB · Qua: THE DIRECTOR · Ngày: 2026-12-11
- **Các frame dưới đây là DỰ ĐOÁN TÍNH TOÁN từ thiết kế keyframe. Bộ test chưa chạy trong After Effects (NOT RUN).** Khi chạy xong, MOTION LAB sẽ xác nhận lại từng frame bằng readback. Mức: L1 (thiết kế), chưa L3.
- File máy đọc được: `ktt-v1_sync-points.csv` (cùng thư mục). Cột `time_s` = frame ÷ 30. Định dạng gợi theo `cue.csv` mà ghi chú của owner nhắc tới ở BO-NAO §B2 mục 8 (lab chưa thấy file mẫu gốc, nên cột là do lab tự đặt).
- MOTION LAB **không chọn SFX, không đặt mức âm lượng**. Phần đó của SOUND LAB.

## 1. Cách MOTION LAB xác định điểm đồng bộ

Mỗi chuyển động có tối đa 5 loại mốc:

| Loại mốc | Nghĩa | Thường hợp với |
|---|---|---|
| `onset` | frame đặt key đầu. Phần tử có thể còn trong suốt | — |
| `first-visible` | frame đầu tiên mắt thấy phần tử | transient của pop / click |
| `peak-speed` | frame có quãng dịch chuyển lớn nhất | đỉnh whoosh |
| `peak` / `land` | đỉnh overshoot, hoặc lúc phần tử đã đi ≥ 90–94 % quãng | âm "đáp" nếu có |
| `cut` | frame phần tử biến mất / cắt cảnh | click ở cú cắt, đuôi whoosh |

Luật gu hình liên quan (L1, `keyframe-gu-viet.md`): tốc độ cao nhất rơi đúng frame bắt đầu (bung) hoặc đúng frame cắt (dồn).

## 2. Bảng mốc (30 fps)

| Comp | Frame | Giây | Loại mốc | Ưu tiên |
|---|---|---|---|---|
| T1_stagger_A | 6 | 0.200 | onset | chinh |
| T1_stagger_A | 7 | 0.233 | first-visible | chinh |
| T1_stagger_A | 9 | 0.300 | onset | phu |
| T1_stagger_A | 10 | 0.333 | land | phu |
| T1_stagger_A | 12 | 0.400 | onset | phu |
| T1_stagger_A | 16 | 0.533 | land | phu |
| T1_stagger_A | 22 | 0.733 | settle | khong |
| T1_stagger_B | 6 | 0.200 | onset | chinh |
| T1_stagger_B | 8 | 0.267 | peak-speed | chinh |
| T1_stagger_B | 9 | 0.300 | onset | phu |
| T1_stagger_B | 12 | 0.400 | onset | phu |
| T1_stagger_B | 22 | 0.733 | settle | khong |
| T2_pop_A | 6 | 0.200 | onset | chinh |
| T2_pop_A | 7 | 0.233 | first-visible | chinh |
| T2_pop_A | 9 | 0.300 | peak | phu |
| T2_pop_A | 11 | 0.367 | settle | khong |
| T2_pop_B | 6 | 0.200 | onset | chinh |
| T2_pop_B | 7 | 0.233 | first-visible | phu |
| T2_pop_B | 9 | 0.300 | visible | chinh |
| T2_pop_B | 17 | 0.567 | peak | phu |
| T2_pop_B | 21 | 0.700 | settle | khong |
| T3_hold-drift-exit_A | 0 | 0.000 | drift | khong |
| T3_hold-drift-exit_A | 60 | 2.000 | exit-start | phu |
| T3_hold-drift-exit_A | 63 | 2.100 | peak-speed | chinh |
| T3_hold-drift-exit_A | 64 | 2.133 | cut | chinh |
| T3_hold-drift-exit_B | 60 | 2.000 | exit-start | phu |
| T3_hold-drift-exit_B | 62 | 2.067 | peak-speed | chinh |
| T3_hold-drift-exit_B | 64 | 2.133 | cut | chinh |

Mô tả đầy đủ từng mốc nằm trong cột `event` và `note` của file CSV.

Tóm tắt mốc **ưu tiên chính** cho mỗi chuyển động:

| Chuyển động | Mốc chính | Gợi ý loại âm (SOUND LAB quyết định) |
|---|---|---|
| T1-A, cụm 3 card bung | f7 (card 1 hiện, đã đi 49 % quãng) | **một** âm cho cả cụm, không phải ba |
| T1-B, cụm 3 card `vao` | f8 (frame nhanh nhất của card 1) | như trên; lưu ý trễ 1 frame so với A |
| T2-A, pop 5 frame | f7 (hiện), đỉnh ở f9 | một pop UI ngắn |
| T2-B, pop 15 frame | f9 (rõ), đỉnh ở f17 | âm có thân dài hơn (lên 11 frame) |
| T3-A, ra tăng tốc | f63–f64 (đỉnh tốc độ trùng frame cắt) | whoosh bắt đầu quanh f60, đỉnh ở f64 |
| T3-B, ra F9 | f62 (đỉnh giữa đoạn) → f64 (cắt) | đỉnh hình và frame cắt lệch nhau 2 frame |
| T3, đoạn trôi f0–f60 | không có | không SFX: không có nguyên nhân nhìn thấy |

## 3. Ràng buộc từ gu SFX của owner mà MOTION LAB thấy đụng tới hình

Nguồn: BO-NAO §B3 "Gu SFX thưa mà nặng" và OWNER_KNOWLEDGE_MAP. Mức L1, SOUND LAB là nơi kiểm.

1. "Tối đa 1 SFX nổi bật mỗi 0,5 giây": cụm T1 có 3 card trong 6 frame (0,2 giây), cả cụm 16 frame (0,53 giây). Suy ra: **cả cụm chỉ được 1 SFX nổi bật**. Đây là suy đoán của MOTION LAB từ hai con số, cần SOUND LAB xác nhận.
2. "~2 cú chuyển động mỗi giây" (gu hình) và "≤ 1 SFX nổi bật mỗi 0,5 giây" (gu tiếng) cho cùng một trần: 2 sự kiện mỗi giây. Hai con số khớp nhau về mặt số học. Chưa kiểm trên video thật.
3. "Chỉ đặt SFX khi có nguyên nhân nhìn thấy được": đoạn trôi 20 px/giây không phải nguyên nhân.
4. "Whoosh ở đỉnh tốc độ", "click ở cú cắt": ở T3-A hai mốc này trùng nhau (f63–f64). Ở T3-B chúng lệch 2 frame.

## 4. Câu hỏi MOTION LAB cần SOUND LAB trả lời

1. Transient nên đặt ở frame `onset` (key) hay `first-visible`? Hai mốc cách nhau 1 frame = 33 ms. Có quy ước "tiếng đi trước hình bao nhiêu ms" nào có nguồn không?
2. Với cú ra 4 frame (133 ms), whoosh dài tối thiểu bao nhiêu thì còn nghe ra là whoosh? Nếu cần dài hơn 133 ms, phần đầu whoosh sẽ nằm trên đoạn trôi: có vi phạm luật "nguyên nhân nhìn thấy được" không?
3. Pop đỉnh 108 % và 115 % có nên khác âm / khác mức không, hay một âm cho cả hai?
4. Một cụm stagger 3 phần tử: 1 âm kéo dài, hay 1 âm chính + 2 âm rất nhỏ? Mức "UI ≈ −17 dB" trong ghi chú của owner có được tính là "không nổi bật" không?
5. Khi cú vào kiểu B có đỉnh tốc độ trễ 1 frame so với kiểu A, tai có phân biệt được không? Nếu không, MOTION LAB có thể bỏ bớt một ràng buộc.

## 5. MOTION LAB sẽ gửi tiếp khi bộ test chạy xong

- Frame đã xác nhận bằng readback thật.
- 6 file MP4 không tiếng để SOUND LAB đặt thử SFX.
- Kết quả owner chọn A hay B, để SOUND LAB chỉ phải làm tiếng cho biến thể được giữ.
