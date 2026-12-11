import {KhongCopyDuoc2, KCD2_FRAMES} from './lab/KhongCopyDuoc2';
import {KhongCopyDuoc, KCD_FRAMES} from './lab/KhongCopyDuoc';
import React from 'react';
import {Composition, type CalculateMetadataFunction} from 'remotion';
import './fonts';
import VIET from '../viet.config.json';
import {AlphaTest} from './scenes/AlphaTest';
import {PopHero, popHeroDefaults, type PopHeroProps} from './scenes/PopHero';
import {PopWords, popWordsDefaults, type PopWordsProps} from './scenes/PopWords';
import {HookChieuSau, hookChieuSauDefaults, type HookChieuSauProps} from './scenes/HookChieuSau';
import {MotChu, motChuDefaults, type MotChuProps} from './scenes/MotChu';
import {Camera3D, CAMERA3D_FRAMES} from './scenes/Camera3D';
import {DungBamGenLai, DBGL_FRAMES} from './scenes/DungBamGenLai';
import {MatchCutTest, MATCHCUT_FRAMES, type MatchCutTestProps} from './scenes/MatchCutTest';
import {KhoiMau43, KM_FRAMES, KM_W, KM_H} from './scenes/KhoiMau43';
import {GomQuy169, GQ_FRAMES, GQ_FPS, GQ_W, GQ_H} from './scenes/GomQuy169';
import {MvMagentX, MV_FRAMES} from './mv/MvMagentX';
import {PostFxTest, type PostFxProps} from './lab/PostFxTest';
import {XPhaTuong, XPT_FRAMES} from './lab/XPhaTuong';
import {NhipThat, NT_FRAMES} from './lab/NhipThat';
import {AnhSangThat, AST_FRAMES} from './lab/AnhSangThat';
import {PixelArcade, PA_FRAMES} from './lab/PixelArcade';
import {KeynoteMagentX, KN_FRAMES} from './lab/KeynoteMagentX';
import {PromoMastery, PM_FRAMES} from './lab/PromoMastery';
import {BotDonViec, BOT_FRAMES} from './lab/BotDonViec';
import {PromoAimm, PA2_FRAMES} from './lab/PromoAimm';
import {LivingBg} from './motion/LivingBg';
import {AimmBrief, AB_FRAMES} from './lab/AimmBrief';
import {ChuyenCanhKit, CCK_FRAMES} from './lab/ChuyenCanhKit';
import {BigWord, bigWordFrames} from './motion/examples/BigWord';
import {Terminal, TERMINAL_FRAMES, TERMINAL_W, TERMINAL_H} from './motion/examples/Terminal';

// Danh sách cảnh. Khung và fps lấy từ viet.config.json (phải khớp project CapCut).
// Cảnh mới: viết trong src/scenes/, rồi thêm một <Composition> ở đây.

const {fps, width, height} = VIET;

// độ dài clip lấy từ props `giay`, để đổi độ dài chỉ cần đổi props, không sửa code
const byGiay: CalculateMetadataFunction<{giay?: number}> = ({props}) => ({
	durationInFrames: Math.max(1, Math.round((props.giay ?? 2) * fps)),
});

type BigWordProps = {word: string; fontFamily: string; capFrac?: number; transparent?: boolean};
const BigWordScene: React.FC<BigWordProps> = (p) => <BigWord {...p} />;

export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="AlphaTest" component={AlphaTest} durationInFrames={2 * fps} fps={fps} width={width} height={height} defaultProps={{}} />
		<Composition
			id="PopHero"
			component={PopHero}
			defaultProps={popHeroDefaults as PopHeroProps}
			calculateMetadata={byGiay as unknown as CalculateMetadataFunction<PopHeroProps>}
			durationInFrames={2 * fps}
			fps={fps}
			width={width}
			height={height}
		/>
		<Composition
			id="PopWords"
			component={PopWords}
			defaultProps={popWordsDefaults as PopWordsProps}
			calculateMetadata={byGiay as unknown as CalculateMetadataFunction<PopWordsProps>}
			durationInFrames={2 * fps}
			fps={fps}
			width={width}
			height={height}
		/>
		{/* HOOK CHIỀU SÂU: cảnh full khung theo DNA ref "Motion inspiration 2025" (xuất MP4) */}
		<Composition
			id="HookChieuSau"
			component={HookChieuSau}
			defaultProps={hookChieuSauDefaults}
			calculateMetadata={byGiay as unknown as CalculateMetadataFunction<HookChieuSauProps>}
			durationInFrames={5 * fps}
			fps={fps}
			width={width}
			height={height}
		/>
		{/* "MỘT CHỮ": showoff AI Media Mastery, minimal kiểu Apple, màu MagentX (ref 019) */}
		<Composition
			id="MotChu"
			component={MotChu}
			defaultProps={motChuDefaults}
			calculateMetadata={byGiay as unknown as CalculateMetadataFunction<MotChuProps>}
			durationInFrames={10 * fps}
			fps={fps}
			width={width}
			height={height}
		/>
		{/* CAMERA 3D test: 3D thật bằng @remotion/three (fly-through → orbit → dolly zoom → push-in) */}
		<Composition id="Camera3D" component={Camera3D} durationInFrames={CAMERA3D_FRAMES} fps={fps} width={width} height={height} />
		{/* "ĐỪNG BẤM GEN LẠI": 40s, 1 chuyến bay camera 3D qua 6 trạm, chuyển cảnh khớp chuyển động */}
		<Composition id="DungBamGenLai" component={DungBamGenLai} durationInFrames={DBGL_FRAMES} fps={fps} width={width} height={height} />
		{/* TEST DẠNG 2 · cắt khớp chuyển động (match cut), 10s */}
		<Composition id="MatchCutTest" component={MatchCutTest} defaultProps={{debug: false} as MatchCutTestProps} durationInFrames={MATCHCUT_FRAMES} fps={fps} width={width} height={height} />
		{/* KHỐI MÀU 4:3 — làm lại ~80% DNA ref 022, khung ngang 4:3 1440×1080 */}
		<Composition id="KhoiMau43" component={KhoiMau43} durationInFrames={KM_FRAMES} fps={fps} width={KM_W} height={KM_H} />
		{/* GOM · quỹ chuyến đi — theo khuôn ref "Quỹ Bạn trọ nam" (16:9, 60fps, 10s), đổi màu + nội dung */}
		<Composition id="GomQuy169" component={GomQuy169} durationInFrames={GQ_FRAMES} fps={GQ_FPS} width={GQ_W} height={GQ_H} />
		{/* MV MAGENTX "Không có gì là không thể" · 9:16 · 30fps · ~51.6s có nhạc, cắt theo beat + lyric */}
		<Composition id="MvMagentX" component={MvMagentX} durationInFrames={MV_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="KhongCopyDuocV2" component={KhongCopyDuoc2} durationInFrames={KCD2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="KhongCopyDuocV2Ngang" component={KhongCopyDuoc2} durationInFrames={KCD2_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="KhongCopyDuoc" component={KhongCopyDuoc} durationInFrames={KCD_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="ChuyenCanhKit" component={ChuyenCanhKit} durationInFrames={CCK_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="AimmBrief" component={AimmBrief} durationInFrames={AB_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="LivingBgTest" component={LivingBg} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={{}} />
		<Composition id="PromoAimm" component={PromoAimm} durationInFrames={PA2_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="BotDonViec" component={BotDonViec} durationInFrames={BOT_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="PromoMastery" component={PromoMastery} durationInFrames={PM_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="KeynoteMagentX" component={KeynoteMagentX} durationInFrames={KN_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="PixelArcade" component={PixelArcade} durationInFrames={PA_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="AnhSangThat" component={AnhSangThat} durationInFrames={AST_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="NhipThat" component={NhipThat} durationInFrames={NT_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="XPhaTuong" component={XPhaTuong} durationInFrames={XPT_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="PostFxTest" component={PostFxTest} defaultProps={{mode: 'bloom', ms: 0} as PostFxProps} durationInFrames={90} fps={30} width={1080} height={1920} />
		{/* POP-STACK: 1 từ khổng lồ chữ Anton, viết hoa, máy kéo ngang (kit capcut-motion) */}
		<Composition
			id="BigWord"
			component={BigWordScene}
			defaultProps={{word: 'ĐIỆN ẢNH', fontFamily: 'Anton', capFrac: 0.5, transparent: false} as BigWordProps}
			durationInFrames={bigWordFrames(fps)}
			fps={fps}
			width={width}
			height={height}
		/>
		{/* nửa trên khung dọc (layout SPLIT): lệnh chạy, máy trả lời, khối chữ trôi lên (kit capcut-motion) */}
		<Composition id="Terminal" component={Terminal} durationInFrames={TERMINAL_FRAMES} fps={fps} width={TERMINAL_W} height={TERMINAL_H} />
	</>
);
