# Download Vault (local, not in Git)

> Đường dẫn trên máy owner: `D:\r&d OpenClaw\EDITING LAB`. Người dùng khác có thể đổi đường dẫn này trong LAB_STANDARD §5b.


Nơi **duy nhất** để mọi agent lưu file tải về (video, project, template, font, nhạc, SFX, transcript, frame…).
Không lưu vào workspace agent, không đưa lên Git.

## Cấu trúc

| Folder | Dùng cho |
|--------|----------|
| `00_INBOX\` | Tạm thời, chưa phân loại. **Phải dọn trong 24h.** |
| `01_TYPE-LAB\` | File tải về cho nhiệm vụ của TYPE LAB |
| `02_MOTION-LAB\` | … MOTION LAB |
| `03_CUT-LAB\` | … CUT LAB |
| `04_SOUND-LAB\` | … SOUND LAB |
| `05_RADAR\` | … RADAR (ảnh chụp, video mẫu của trend) |
| `06_PIPELINE\` | … PIPELINE ENGINEER (tool, test media, benchmark output) |
| `07_DIRECTOR\reports\` | Báo cáo cuối, bản export |
| `07_DIRECTOR\owner-uploads\` | File anh Minh gửi lên (vd: file kiến thức gốc) |
| `08_LIBRARY\` | Tài nguyên **dùng lại nhiều lần**, chia theo loại: fonts, music, sfx, video-templates, stock-footage, graphics, luts-presets, 3d |
| `99_ARCHIVE\` | Nhiệm vụ đã xong, đã được Director duyệt |
| `_TEMPLATE_TASK\` | Mẫu folder cho một nhiệm vụ: copy rồi đổi tên |

## Folder nhiệm vụ (trong mỗi lab)

```
<LAB>\YYYY-MM-DD_<ten-nhiem-vu>\
  01_source-videos\   video mẫu, reel, tutorial
  02_projects\        AEP, PRPROJ, MOGRT, DRP, template giải nén
  03_audio\           nhạc, SFX, voice dùng riêng cho nhiệm vụ
  04_frames\          frame grab, screenshot, contact sheet
  05_transcripts\     transcript, subtitle (SRT/VTT)
  06_renders\         bản tái tạo (REPLICATE), test render
  07_docs-refs\       PDF, bài viết, tài liệu tham khảo đã lưu
  _MANIFEST.md        danh sách file: nguồn, license, ngày, agent
```

## Quy tắc đặt tên

- Folder nhiệm vụ: `YYYY-MM-DD_ten-ngan-gon` (chữ thường, gạch nối, không dấu). Ví dụ: `2026-12-11_creator-typography`.
- File: `YYYY-MM-DD_<nguon>_<tac-gia>_<mo-ta>.<ext>`. Ví dụ: `2026-12-11_instagram_editlobby_hook-caption.mp4`.
- Envato: `envato_<itemId>_<ten-item>`. Ví dụ: `envato_ABC123_kinetic-title-pack`.
- Không dấu tiếng Việt, không ký tự đặc biệt, không khoảng trắng trong tên file.

## Quy tắc

1. Mỗi file tải về phải có một dòng trong `_MANIFEST.md` của folder đó.
2. Tài nguyên dùng lại nhiều lần thì để trong `08_LIBRARY\<loại>\`. Folder nhiệm vụ chỉ ghi đường dẫn tới nó, không copy trùng.
3. File Envato/licensed **không bao giờ** đưa lên GitHub hay chia sẻ công khai.
4. Không xoá file gốc. Nhiệm vụ xong thì Director chuyển cả folder sang `99_ARCHIVE\<LAB>\`.
