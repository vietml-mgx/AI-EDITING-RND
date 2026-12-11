# 027 · Secureframe Defense — tối + teal + vật thể kính 3D (look đích cho MagentX)

- **Nguồn:** https://www.pinterest.com/pin/333759022407812162/ · board Motion của Philipp · xem 2026-11-10
- **Loại:** promo SaaS bảo mật 41s · **Khung:** 16:9 · **Vết cắt:** 3 cắt cứng + 5 cụm chuyển liên tục → **lai DẠNG 1 + 2** (đa số nối bằng nhoè, zoom, quầng sáng)
- **Look:** **L01 Tối teal kính** — rất sát màu MagentX (#022A32 / #00F7A9)
- **Tag:** toi, teal, aurora, luoi-o-mo, kinh-3d, khien, dof, bloom, glitch-pixel, doi-tong-mau-theo-y, chu-khong-lo-zoom-xuyen, ui-nghieng-3d, cta-nut
- **Tờ frame:** `sheet-tong.png` · `sheet-day.png` (mỗi 0.5s) · `sheet-chinh.png` (8 frame to)

## DNA
1. **Đổi tông màu theo ý nghĩa:**
   - 0–5.6s (vấn đề: "CMMC preparation takes 12+ months and costs $200K+") dùng **vàng hổ phách** trên nền tối: trục thời gian tháng Apr → Sep có tia sáng chạy, mặt đồng hồ có kim quét.
   - Đúng lúc kim quét hết vòng, màu chuyển **vàng → teal** (5.6s) và từ đó tới hết là teal/mint (giải pháp).
2. **Nền:** gần đen #03161A, **lưới ô vuông rất mờ**, một **quầng teal lớn mềm** (aurora) trôi chậm sau vật thể, bụi sáng li ti.
3. **Vật thể kính 3D:** khiên bo tròn bằng kính teal có khúc xạ và viền sáng, quả cầu kính, chữ "CMMC" khắc trên cạnh khối. Xoay chậm, luôn có DOF.
4. **UI:** panel giao diện đặt nghiêng trong không gian, nửa xa mờ; bảng dữ liệu phát sáng mint.
5. **Chữ:** sans trắng–mint, có glow nhẹ, cỡ vừa; từ khoá **cực lớn zoom xuyên qua** ("CMMC Ready" 33–35s) rồi câu chốt to: "in weeks" / "**not months**" / "without breaking the bank".
6. **Điểm nhấn kỹ thuật:** glitch khối pixel trắng 0.5s ở "Introducing" (7.1s); flash sáng trắng–mint làm cầu nối (13.1s); số "<30 mins" có vòng chấm xoay.
7. **CTA:** logo chữ + nút mint "Book Demo", con trỏ tới bấm.

## Chuyển động soi từng frame (soi lại 2026-11-13, bước 1/15 s — Việt chê keyframe bản BẬT ĐÈN v02)
**Khuôn nhịp của mọi beat (1–1,5 s):** VÀO 2–4 frame có nhoè (zoom / whip / mosaic) → GIỮ 0,6–1 s nhưng **luôn trôi** (scale nhích, xoay 3D chậm, camera đẩy) → RA tăng tốc 3–5 frame (zoom nhoè, loé trắng). Không có khung nào đứng im; không có cú dừng giữa chừng.
- **Chữ mở (0–3 s):** cỡ nhỏ–vừa giữa khung. Từ mới ("preparation") trượt vào từ phải + tô gradient hổ phách, **cả dòng tự dời trái để căn giữa lại**. Chữ hơi nghiêng 3D và trôi theo máy.
- **Trục thời gian (0,8–3 s):** đốm sáng chạy trái → phải kéo vệt; **máy đi theo đốm sáng** (nhãn tháng trôi ngược); nhãn nào đốm đi qua thì sáng lên.
- **Kim quét = wipe chữ (3,0–3,5 · 4,3–4,7 · 6,0–6,4 s):** một nêm sáng quay quanh tâm mặt đồng hồ trong ~0,4 s (nhanh giữa, hãm cuối); chữ cũ đổi thành chữ mới **đúng chỗ kim đi qua**. Sau mỗi cú quét mặt đồng hồ loé rồi tắt dần 0,4 s.
- **Đổi tông (5,0–6,0 s):** không fade. **Chớp** hổ phách → teal → hổ phách → lục → teal trong ~1 s, kim nhảy vị trí theo từng nháy (như đèn chập chờn rồi sáng hẳn).
- **"Introducing" (6,4–7,5 s):** zoom nhoè xuyên → chữ đáp nhoè → nét trong 3 frame, glow. 0,4 s sau: tia sáng + ô vuông nhỏ bật quanh chữ → 4 frame khối pixel đen trắng viền lệch màu → 2 frame trắng → 1 frame đen → chữ cái logo văng tứ tung rồi **bay về chỗ** thành logo trong 0,3 s, có vệt sáng cong bên dưới.
- **Logo punch bậc thang (8,2–8,5 s):** logo phóng to **theo từng nấc 1 frame** (2 nấc cách nhau ~3 frame), không ease.
- **Vật thể kính vào (8,6–9,2 s):** logo thoát lên trên rất nhanh, khiên trồi từ dưới **trong lúc đang xoay** (từ nghiêng cạnh → quay mặt), nhoè → nét trong 4 frame, rồi xoay chậm đều. Quả cầu kính bay vào từ góc trên trái (0,4 s) → **cắt cứng sang cận cảnh** (cầu + cạnh khối có chữ khắc) → cầu **chìm vào khối kính** có gợn sóng.
- **Chữ quanh vật thể (11,2–12,6 s):** "Automate" (trên trái) và "end-to-end" (dưới phải) **gõ từng ký tự có ký tự nhiễu** (decode), mỗi cụm ~0,6 s, cỡ nhỏ, không đè vật thể.
- **Sang UI (12,6–13,9 s):** khiên phóng thẳng vào máy (tăng tốc) → loé trắng–mint 3 frame → panel UI **từ mờ về nét** 0,6 s, đang nghiêng và đẩy tới chậm; logo gõ từng chữ phía trên.
- **Panel xoay (17,0–18,5 s):** chữ nhoè ngang → khối mosaic lục → panel hiện chính diện, giữ 0,4 s → **xoay trục Y sang nghiêng** trong 0,25 s rồi tiếp tục xoay rất chậm, bên trái có đám hạt dữ liệu, DOF nặng.
- **Số lớn "<30 mins" (19,5 s):** đáp trong 2 frame, sau đó scale nhích chậm; có vệt chấm vẽ cung.
- **Chữ khổng lồ zoom xuyên (33,0–34,8 s):** máy **trượt ngang dọc theo chữ cực lớn đang mờ** (chữ tối trên aurora sáng) ~1,2 s gần đều → zoom lùi nhanh 0,3 s lộ cả cụm "CMMC Ready", từ sau gõ sáng rồi dịu.
- **Câu chốt (36,2 s):** "not" bật **to ngay, cắt cứng**, trắng glow; "months" vào sau 2 frame; giữ + nhích scale.
- **CTA (38,5–41 s):** logo trượt vào có nhoè, từ thứ hai trễ 2 frame. Nút bật ra từ 1 thanh nhỏ, chữ nút gõ vào. **Con trỏ vào từ mép dưới theo đường cong, hãm dần, tự xoay thẳng lại** (0,4 s) → click ở ~40,0 s: **cả cụm logo punch +5 %**, tia sáng lấp lánh quanh nút 0,3 s → con trỏ **văng ra góc dưới phải** rất nhanh (kéo dài vì nhoè).

## Bài học cho MagentX
- Đây là phiên bản "đủ đô" của look mình đang dùng. So với `Camera3D` v2 còn thiếu: **lưới ô mờ trên nền**, **aurora teal lớn**, **khúc xạ kính**, **pha màu ấm cho phần vấn đề** rồi mới chuyển sang teal.
- Chuỗi "vấn đề (ấm) → giải pháp (teal) → số liệu → CTA" dùng lại nguyên được cho ads AI Media Mastery.

## Làm lại trong Remotion
- Nền: `radial-gradient` teal lớn trôi theo frame (poline) + SVG pattern lưới opacity 0.06 + hạt bụi.
- Kính 3D: `@remotion/three` `meshPhysicalMaterial` (`transmission`, `thickness`, `ior`, `clearcoat`) + đèn rim; tách lớp DOF.
- Đổi tông: nội suy 2 hành trình màu poline (hổ phách → teal) theo một `progress`.
- Glitch: 6–8 khối chữ nhật trắng vị trí theo `seed()`, 3–4 frame, không quá 3 nháy/giây.

## Dùng khi nào
Ads và promo MagentX / AI Media Mastery, sản phẩm công nghệ, bảo mật, tài chính; mọi video cần "tối, sang, hiện đại".
