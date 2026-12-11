# PHASE 2 · NHẠC · lần 1 — prompt Suno (Việt chốt 14/11)

**Brief:** nhạc nền video SaaS AIMM "hỏi thăm học viên" 16:9 · dựng ~34,8 s · **124 BPM (1 phách = 0,484 s · 1 bar = 1,935 s · 18 bar)** · intro thưa cho đoạn chat → build hồi hộp → 1 nhịp im → DROP đúng shot showcase đầu → groove sáng cho showcase cắt nhanh → button kết cho end card.

## Bar map (đích — đo lại BPM / drop thật sau khi gen rồi tính lại)
| Bar | Timecode | Section | Cảnh |
|---|---|---|---|
| 1–2 | 0,0–3,9 | Intro thưa, filter | MagentX: "chào bạn 👋" + "khoá level 3 xong rồi, bạn làm được gì chưa?" |
| 3–4 | 3,9–7,7 | Intro | học viên "…" đang gõ → "cũng tạm thôi..." |
| 5–6 | 7,7–11,6 | Build + riser | gửi 3 video; 9,7 s đỉnh build: "MÌNH KHÔNG TIN MÌNH LÀM RA MẤY CÁI NÀY 🔥" |
| 6 (phách 4) | 11,1–11,6 | 1 nhịp im | zoom vào video |
| 7–16 | 11,6–31,0 | **DROP** + groove | showcase ~30 shot, cắt theo phách / nửa phách |
| 17–18 | 31,0–34,8 | Outro button | end card AIMM + LV3 + comment "MASTERY" |

## Style Box (329/1000)
```
Nu-disco dance-pop instrumental, 124 BPM, sparse intro then a punchy drop. Four-on-the-floor kick, slap-funk bassline, chopped rhythm guitar, bright string stabs. Filtered muted intro, snare-roll riser with a one-beat silence before the drop, glossy modern mix, tight and concise.
```

## Exclude Styles
(none — gói Free không có ô này; dựa vào Instrumental On)

## Lyrics Box
```
[Intro - muted filtered]

[Build - rising tense]

[Drop - full groove punchy]

[Main Theme - bright funky]

[Outro - tight button]
[End]
```

## Generation Settings
| Model | Variety | Max Mode | Instrumental | Vocal Gender | Duration | Weirdness / Style Influence |
|---|---|---|---|---|---|---|
| v6-mini (gói Free) | Off nếu có | Off | On | — | Auto | 50 / 70 |

**Kế hoạch gen:** 2 lượt × 10 credit = 4 bản. Việt nghe, chọn 1 bản → Claude đo BPM + vị trí drop thật, cắt nhạc theo vạch bar về ~35 s, lập bảng mốc giây.

## Đã tạo (14/11, v6-mini, 2 lượt = 4 bản, ~20 credit Free)
| Bản | Dài | Link |
|---|---|---|
| A1 | 3:05 | https://suno.com/song/e379d41a-fa2a-4c16-877d-251d9d6fd6ad |
| A2 | ~3:02 | https://suno.com/song/44ed0f31-b137-47d2-ad4c-6829db8903d6 |
| B1 | 3:05 | https://suno.com/song/aa88e7c7-65e4-4084-ada0-e8026417cf0e |
| B2 | 3:09 | https://suno.com/song/133c9a5a-af2e-48e3-95f1-d89584e16c3f |

Nghe chọn theo: intro thưa đủ dài (≥ 8 s) trước drop · drop rõ (kick + bass vào mạnh) · groove sau drop sáng, không lẫn giọng hát · có đoạn kết gọn. Không cần đúng thứ tự cấu trúc: Claude cắt nhạc theo vạch bar (ghép intro + build + drop + outro) về ~35 s.

**Bản quyền:** v6-mini gói Free **không dùng được cho quảng cáo / thương mại**. Bản này chỉ để dựng nháp và duyệt nhịp. Trước khi chạy ads: Việt nâng Pro → gen lại bằng v6 cùng prompt → thay nhạc (cùng 124 BPM, khớp lại theo bar).
