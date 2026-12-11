// Cấu hình Remotion. Định dạng xuất (ProRes alpha, MP4, PNG) do scripts/xuat.mjs truyền vào từng lệnh.
import {Config} from '@remotion/cli/config';

Config.setOverwriteOutput(true);
Config.setVideoImageFormat('png');
// Cảnh 3D (@remotion/three) cần WebGL trong Chrome headless → dùng renderer ANGLE (Windows).
Config.setChromiumOpenGlRenderer('angle');
