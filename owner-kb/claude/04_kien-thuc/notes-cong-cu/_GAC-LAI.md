# Những thứ Claude gác lại / cần Việt biết (đêm 2026-11-10)

| # | Việc | Vì sao gác / đã xử lý thế nào | Việt quyết |
|---|---|---|---|
| 1 | `python.exe` của venv do uv tạo bị Windows chặn ("An Application Control policy has blocked this file", Smart App Control) | KHÔNG tắt/không sửa chính sách bảo mật. Bỏ venv, dùng thẳng `python.exe` gốc của bản CPython portable (Windows cho chạy). | Không cần làm gì |
| 2 | uv tự tạo `C:\Users\ceomg\.local\bin\python3.12.exe` (ngoài thư mục cho phép) | Đã xoá ngay (cả thư mục `.local` rỗng vừa tạo), thêm `UV_PYTHON_BIN_DIR` để không tái diễn | Không cần làm gì |
| 3 | Blender MCP: các dịch vụ tạo/tải 3D cần tài khoản hoặc API key (Hyper3D Rodin, Tripo, Meshy, Sketchfab, Poly Pizza, Hunyuan) | Không tạo tài khoản, không nhập key. Poly Haven (CC0, không cần key) dùng được. | Muốn dùng dịch vụ nào thì tự tạo key |
| 5 | Suno free: tạo được 2 bản "MagentX test bed 110" trong Workspace của Việt, nhưng gói free có 0 lượt tải | Không mua, không dùng extension tải lách giới hạn. Dùng beat MV của Việt tách giọng (Demucs) làm nhạc test | Muốn dùng Suno: gói Pro ($10/tháng, 20 lượt tải, có quyền thương mại) |
| 6 | Model nhạc ACE-Step (12–14 GB) | Việt nói không cần lắm → không cài | — |
| 4 | Lệnh cài một dòng của Blender MCP (`irm … | iex`) | Không chạy script tải từ mạng. Cài thủ công từng bước (PyPI + copy addon), đọc code trước. | Không cần làm gì |
| 7 | (12/11) Smart App Control chặn `torch_cuda.dll` (PyTorch CUDA 2.6 ở `venv-depth`, trước đó chạy được) | Không tắt bảo mật. Model torch chạy CPU (chậm hơn: SAM 2.1 ≈ 3.5 s/frame); GPU chỉ qua ONNX Runtime DirectML (Microsoft ký) | Muốn GPU cho torch thì phải chỉnh Smart App Control (việc của Việt, mình không đụng) |
| 8 | (12/11) `pycolmap` (_core.pyd) và `scenedetect.exe` bị chặn | Đã gỡ pycolmap (DA3 dùng module rỗng thay); PySceneDetect gọi qua Python | Không cần làm gì |
| 9 | (12/11) Tải checkpoint từ `dl.fbaipublicfiles.com` lỗi "Could not establish trust relationship" (SSL) | Không tắt kiểm chứng chỉ; lấy đúng checkpoint SAM 2.1 từ HF chính chủ `facebook/` | Không cần làm gì |
