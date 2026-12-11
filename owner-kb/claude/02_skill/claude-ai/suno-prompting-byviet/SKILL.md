---
name: "suno-prompting-byviet"
description: Viết, sửa và review prompt Suno họ v6 (v6, v6-wild, v6-mini) cho nhạc phim AI, film score, TVC/quảng cáo, nhạc nền talking-head và bài có lời tiếng Việt. Ra đủ Style Box, Exclude Styles, Lyrics Box có structure tag kèm performance cue, Generation Settings (model, Variety, Max Mode, Duration, sliders), khóa BPM và lập bar map để cắt khớp timecode, kèm dự trù credit. LUÔN dùng skill này khi người dùng nhắc tới Suno, prompt nhạc, nhạc nền, score, soundtrack, jingle, nhạc quảng cáo, viết lời cho Suno, BPM cho đoạn dựng, nhạc cho phim hoặc video, hoặc dán một prompt Suno để sửa, rút gọn, review, kể cả khi không nói chữ prompt.
---

# Suno Prompting byViet

Kiến thức và quy trình viết prompt Suno cho phim AI, TVC và video. Không MCP, không script, không file track: chỉ đọc và làm theo.

Ngôn ngữ: giải thích cho người dùng bằng tiếng Việt, thuật ngữ giữ tiếng Anh. Style Box và Exclude Styles viết tiếng Anh. Lyrics Box viết bằng ngôn ngữ của bài hát.

---

## Nguyên tắc nền

**Suno hiểu theo nghĩa đen, nhưng chỉ khi Variety = Off.** Họ v6 làm đúng điều được viết, nên prompt đơn giản và nói thẳng là tốt nhất. Để Variety ở mức khác thì Suno viết lại Style Box trước khi model đọc, mọi công engineering mất trắng.

**Mỗi descriptor phải mang thông tin riêng.** Thứ làm loãng Suno là đống từ đồng nghĩa: "epic, grand, powerful, dramatic, cinematic" là một mood nói năm lần. Với nhạc phim, đống từ này chính là nhạc AI slop. Thay bằng chi tiết cụ thể: nhạc cụ, cách chơi, không gian, độ dày, đường cong cường độ.

**Suno hát MỌI THỨ trong Lyrics Box**, trừ structure tag trong ngoặc vuông. Không chú thích, không ngoặc đơn.

**Không bao giờ dùng tên nghệ sĩ hay ban nhạc** trong Style Box. v6 tự thay bằng style khác và báo "Artist name '…' replaced". Mô tả chất âm thay vì gọi tên.

**Chỉ làm ở Advanced Mode.** Simple Mode tự mở rộng phần lời được đưa vào.

---

## Bước 1. Chốt brief

Cần đủ các thông tin dưới đây. Thiếu thông tin quyết định thì hỏi gọn một lượt, không tự lấp. Giả định nhỏ còn lại vẫn viết tiếp, nhưng liệt kê thành câu hỏi ở mục "Cần xác nhận" cuối câu trả lời.

- **Mục đích:** score cho phim AI, TVC/quảng cáo, nền cho talking-head/demo, hay bài hát có lời.
- **Có lời hay instrumental.** Có lời thì: ngôn ngữ gì, người dùng đưa lời hay cần viết.
- **Thời lượng mục tiêu**, và đã có bản dựng hoặc timecode chưa.
- **BPM.** Đã có bản dựng thì lấy BPM theo nhịp cắt. Chưa có thì chốt BPM ngay, vì timecode của prompt video sẽ viết theo bar của nhạc.
- **Đường cảm xúc theo beat cảnh**, và các điểm hit/drop cần khớp hình.
- **Giọng hát** (giới, chất giọng), hoặc có dùng Voice / Custom Model không.
- **Gói Suno:** Pro/Premier mới có ô Exclude Styles riêng. Free chỉ có v6-mini.

---

## Bước 2. Khóa BPM và lập bar map

Áp dụng cho mọi cue cần khớp hình. Nhịp 4/4:

- 1 beat = 60 / BPM giây
- 1 bar = 240 / BPM giây

| BPM | 1 bar | 15s | 30s | 60s |
|---|---|---|---|---|
| 60 | 4.0s | 3.75 bar | 7.5 bar | 15 bar |
| 72 | 3.333s | 4.5 | 9 | 18 |
| 80 | 3.0s | 5 | 10 | 20 |
| 90 | 2.667s | 5.62 | 11.25 | 22.5 |
| 96 | 2.5s | 6 | 12 | 24 |
| 100 | 2.4s | 6.25 | 12.5 | 25 |
| 120 | 2.0s | 7.5 | 15 | 30 |
| 128 | 1.875s | 8 | 16 | 32 |

Quy tắc:

- **Spot TVC 15/30/60s:** ưu tiên BPM cho thời lượng chia tròn bar (80, 96, 128), để điểm kết rơi đúng vạch bar.
- Chia section theo số bar chẵn (4, 8, 16) để mọi điểm cắt rơi trên vạch bar.
- Lập bảng: bar → timecode → section tag → beat cảnh.
- **BPM trong Style Box là chỉ dẫn, không phải cam kết.** Sau khi gen, đo BPM thật trên file (trong NLE hoặc DAW) và tính lại lưới bar trước khi viết timecode cho prompt video.
- Độ dài section thật sẽ không khớp tuyệt đối với bar map. Gen dư dài hơn cần một chút, cắt và fade trong hậu kỳ.

---

## Bước 3. Style Box (tối đa 1.000 ký tự)

**Có lời:** `[Vocal]. [Genre/instrumentation]. [Production notes]`. Vocal LUÔN đứng đầu.

- ✓ `Male baritone, gritty, emotional. Heavy rock, distorted guitars`
- ✗ `Heavy rock, distorted guitars. Male baritone vocals`

**Instrumental:** bỏ khối vocal: `[Genre, tempo, density]. [2–3 nhạc cụ]. [Production, texture, dynamic]`.

Quy tắc:

- **Genre:** 2–3 descriptor, theo pattern `[Primary genre] + [1–2 subgenre modifier] + [1 nhạc cụ/kỹ thuật then chốt]`. Trộn tối đa 3 genre ("indie folk meets trip-hop"). Từ 5 genre trở lên là loãng: Suno không đáp ứng nổi cùng lúc.
- **Luôn ghi rõ tempo (BPM), độ dày (sparse / layered / busy) và độ dài (short / concise / extended).** Khi brief bỏ ngỏ, v6 được ghi nhận là nghiêng về chậm, thưa và dài.
- **Nhạc cụ:** 2–3 cái then chốt, cái nào cũng phải có lý do có mặt. Không liệt kê cả dàn nhạc.
- **Giọng:** dùng descriptor chất giọng cụ thể. "gravelly, belting" tốt hơn "powerful".
- **Soát đống đồng nghĩa trước khi giao:** mỗi khái niệm gộp còn 1–2 từ. Khoảng 10 descriptor tập trung là ổn, chỉ cắt khi phình thật (trên ~12). Mốc 4–7 chỉ là điểm khởi đầu, không phải luật của Suno.
- **Mood nền** đặt ở Style Box. **Biến đổi theo từng section** đưa vào performance cue trong Lyrics Box, không chất thêm tính từ.
- **Dùng Voice:** bỏ descriptor giới và âm vực. **Dùng Custom Model:** bỏ ngôn ngữ production chung chung.
- **Không viết `no drums` trong Style Box.** Trên v6 cách này không có tác dụng (một test tuần ra mắt thấy "no drums" bị bỏ qua) và còn có thể kéo chính thứ đó vào. Dùng ô Exclude Styles.
- Ghi số ký tự `(n/1000)` cạnh Style Box.

**Score phim:**

- ✗ `Epic cinematic emotional orchestral, powerful, grand, dramatic, inspiring`
- ✓ `Neo-classical film score, 96 BPM, sparse then slowly building. Felt piano, low cello ostinato, soft taiko pulse. Close-mic intimate piano, dark warm tone, one controlled crescendo, concise.`

**Nền cho talking-head/demo:** nhạc phải nhường chỗ cho giọng nói. Instrumental, sparse, nhịp đều, không có lead melody nổi bật tranh với lời thoại, không đổi cường độ lớn giữa chừng.

---

## Bước 4. Exclude Styles (tối đa 1.000 ký tự)

- Exclude chỉ **dịch xác suất**, không phải bộ lọc cứng, và không thắng được một prompt đang ngầm đòi chính thứ đó.
- Pro/Premier dùng ô Exclude Styles riêng (Custom Mode → Advanced Options). Gói không có ô này thì viết lại prompt sao cho không ngụ ý thứ cần tránh.
- **Tối đa 2–4 mục, ghi phần tử trần:** `drums`, `electric guitar`, `autotune`. Không viết `no drums`: ô này đã là phủ định, và nếu giá trị lỡ rơi vào Style Box thì nó thành lời đòi trống.
- Suno hay tự thêm giọng tập thể. Muốn chặn: `choir`, `crowd vocals`, `backing vocals`, `gang vocals`, `call-and-response`, `vocal harmonies`, `layered vocals`. Vẫn là xác suất, nên đi kèm Style Box gọn hơn.
- Chỉ thêm khi có lý do rõ. Ví dụ: acoustic folk → `electric instruments, drums`; a cappella → `instruments`; lo-fi chill → `aggressive vocals`.
- **Luôn in ô này trong output, kể cả khi trống: ghi `(none)`**, để biết là đã cân nhắc chứ không bị quên.

---

## Bước 5. Lyrics Box (tối đa 5.000 ký tự)

Chỉ có hai thứ: lời được hát, và structure tag trong `[ ]`.

Không bao giờ đặt vào đây: `(Machine-gun snare, guitars explode)`, `(Instrumental break)`, `(Verse 1)`, tên ca sĩ, ghi chú production. Tất cả sẽ bị hát thành lời.

**Structure tag có trong skill này:** `[Intro]`, `[Verse]`, `[Pre-Chorus]`, `[Chorus]`, `[Post-Chorus]`, `[Bridge]`, `[Break]`, `[Interlude]`, `[Instrumental]`, `[Main Theme]`, `[Guitar Solo]`, `[Instrumental Break]`, `[Drum Break]`, `[Fade In]`, `[Fade Out]`, `[Outro]`, `[End]`, `[Continue]` (khi extend).

**Performance cue là mặc định, không phải tùy chọn.** Gắn 1–2 từ chỉ cách thể hiện vào mỗi tag: `[Verse 1 - cold regal]`, `[Bridge - raw breaking]`. Đây là cách mang đường cảm xúc qua cả bài. Để toàn `[Verse]`/`[Chorus]` trần là nguyên nhân phổ biến khiến output phẳng và generic. Đặt biến đổi mạnh nhất ở chỗ cảm xúc đổi chiều.

**Accent tag đứng riêng** (`[Whispered]`, `[Aggressive]`): dùng tiết kiệm, và tính chung ngân sách **tối đa 3 descriptor trong ngoặc vuông mỗi section** (cue + accent). Quá 3 gây nhiễu. Accent tag không thay được mood trong Style Box.

**Kết bài:** luôn `[Outro]` rồi `[End]`. `[End]` là tín hiệu dừng mạnh nhất, chống bài bị cắt cụt hoặc lặp.

**Instrumental:** bật `Instrumental: On`. Lyrics Box chỉ có tag kèm cue, không lời.

**Song ca, đối đáp:** xen kẽ tag theo từng nhân vật, và ghi trong Style Box, ví dụ `Dual vocalists, male and female, trading verses`.

**Hiệu ứng môi trường (mưa, bước chân, đám đông):** với phim và TVC, mặc định KHÔNG gen SFX trong nhạc. Làm sound design riêng ở hậu kỳ để chủ động mix và cắt. Chỉ đưa vào khi người dùng muốn: khi đó mô tả trong Style Box, và nếu thêm vào Lyrics Box thì chỉ ở dạng tag `[ ]`, không ngoặc đơn. Cú pháp tag SFX chưa được kiểm chứng trong skill này, phải gen thử.

**Phát âm:** từ bị hát sai thì viết lại theo phiên âm ngay trong Lyrics Box.

**Lời tiếng Việt:** nguồn của skill này chưa có dữ liệu kiểm chứng riêng cho tiếng Việt. Quy trình: viết đủ dấu → gen thử → ghi lại từ bị hát sai thanh hoặc sai âm → viết lại theo phiên âm → gen lại. Từ tiếng Anh hoặc viết tắt chen trong lời tiếng Việt (tên thương hiệu, "AI") có rủi ro bị đọc theo tiếng Việt, ví dụ "AI" thành chữ "ai". Báo trước rủi ro này và đề xuất một cách viết phiên âm để test.

Format:

```
[Intro - airy]

[Verse 1 - intimate]
Dòng lời 1
Dòng lời 2

[Chorus - bright lifted]
Dòng lời chorus

[Outro - soft]
[End]
```

---

## Bước 6. Generation Settings

Advanced Mode → More Options. Điền đủ mỗi lần giao prompt.

| Setting | Quy tắc |
|---|---|
| **Model** | `v6` cho bản hoàn thiện. `v6-wild` cho lượt thăm dò khi chưa chốt sound, hoặc ở thể loại v6 bị ghi nhận yếu/generic: grunge, metal, alt-country, synth-pop, và giọng rock hay soul hoài cổ cứ trôi về chất giọng stock (trong một A/B bảy thể loại, wild thắng về character ở indie rock, R&B/soul, metal; v6 thắng về fidelity ở mọi thể loại). Sau đó Cover bản ưng trên `v6`, nhưng bước này còn thử nghiệm: chưa ai chứng minh Cover giữ được character của wild. `Custom: <tên>` khi cần một âm thanh nhất quán cho cả series. `v6-mini` chỉ có ở gói Free và **output không dùng để phát hành được: không bao giờ dùng cho việc của khách hay quảng cáo**. |
| **Variety** | **Off, luôn luôn** khi Style Box đã được engineer. Mức Normal (mặc định trên v6/v6-mini) cho phép Suno viết lại Style Box. Nếu có lý do nâng lên, ghi lý do. |
| **Max Mode** | **On** cho bài trên ~2:00, mọi Cover, mọi Voice (khuyến nghị của Suno; 20 credit thay vì 10). **Off** cho ý tưởng ngắn và bản nháp. Chưa được test trên `v6-wild`. |
| **Instrumental** | On cho score và nhạc nền; Off khi có lời. |
| **Vocal Gender** | Theo mô tả giọng. Ghi `—` khi Voice hoặc Custom Model đã quyết định giọng. |
| **Duration** | `Auto`, trừ khi cần độ dài mục tiêu. Custom nhận 10s–6:00 và **cắt cứng** tại giá trị đó; lời không vừa sẽ bị hát dồn. Với bài có lời, Auto + số section an toàn hơn. Cách nào cũng nên dự trù 2–3 lượt gen mới trúng độ dài. |
| **Weirdness / Style Influence** | 50 / 50 mặc định (bảng range theo thể loại không có trong skill này). Style Influence ở 50 là bỏ đi một nửa quyền lực của prompt: tăng nó trước khi đổ lỗi cho prompt. |
| **Audio Influence** | Chỉ khi có audio đính kèm (Cover / Voice): khoảng 0.70–0.85 cho Voice. |

Cover bị lệch melody gốc: kiểm tra Variety Off và Max Mode On trước, sau đó mới tăng Audio Influence.

---

## Thời lượng và cấu trúc

| Độ dài | Cấu trúc |
|---|---|
| ~1:00–1:30 | `[Intro]` → `[Main Theme]` → `[End]`, Instrumental On. |
| Dưới 2:00 | 1–2 section + `[End]`, ít tag; thêm "short" hoặc "concise" vào Style Box. Hợp cue cắt cảnh, interlude. |
| Dưới 3:00 | Tối đa 2 verse, bridge ngắn, không có đoạn instrumental dài. |
| 3:00–5:00 | Cấu trúc chuẩn. |
| Trên 5:00 | 3+ verse, pre-chorus, bridge, 1–2 đoạn instrumental; cân nhắc "extended". Tối đa 8 phút (Auto/Extend); Duration Custom tối đa 6:00. |

- **Số section là cần gạt chính của độ dài:** ít tag hơn thì bài ngắn hơn.
- **TVC 15/30/60s:** không cố gen đúng 15 hay 30 giây. Gen một cue ~1:00 có cấu trúc rõ, kết bằng `[Outro]` + `[End]`, rồi dựng xuống bản 15/30 trong hậu kỳ theo vạch bar. Giữ phần đuôi của `[End]` làm "button" kết spot.
- **Extend:** "Continue from this song" → `[Continue]` trong Lyrics Box → viết thêm section. Tổng tối đa 8 phút.

---

## Bước 7. Format output

Dùng đúng khung này mỗi lần giao prompt. Mỗi ô của Suno nằm trong code block riêng để copy thẳng.

```
**Brief:** mục đích · thời lượng · BPM (1 bar = …s) · đường cảm xúc

**Bar map** (chỉ khi cue cần khớp hình)
| Bar | Timecode | Section | Beat cảnh |

**Style Box** (n/1000)
→ code block

**Exclude Styles**
→ code block, hoặc (none)

**Lyrics Box**
→ code block

**Generation Settings**
| Model | Variety | Max Mode | Instrumental | Vocal Gender | Duration | Weirdness / Style Influence |

**Kế hoạch gen:** số lượt dự kiến × credit mỗi lượt (10, hoặc 20 với Max Mode). Mỗi lượt sửa chỉ đổi một biến.

**Cần xác nhận:** các giả định, viết thành câu hỏi.
```

### Ví dụ: cue phim 1 phút, instrumental, 96 BPM

**Brief:** score cảnh mở phim AI · ~1:00 · 96 BPM (1 bar = 2.5s, 24 bar) · căng nhẹ → dâng → nén lại.

| Bar | Timecode | Section | Beat cảnh |
|---|---|---|---|
| 1–8 | 0:00–0:20 | Intro | nhân vật một mình, tĩnh |
| 9–24 | 0:20–1:00 | Main Theme | quyết định, bắt đầu chuyển động |

**Style Box** (189/1000)
```
Neo-classical film score, 96 BPM, sparse then slowly building. Felt piano, low cello ostinato, soft taiko pulse. Close-mic intimate piano, dark warm tone, one controlled crescendo, concise.
```

**Exclude Styles** (giữ cue tiết chế, không trôi về kiểu trailer)
```
choir
```

**Lyrics Box**
```
[Intro - sparse hesitant]

[Main Theme - rising restrained]

[End]
```

**Generation Settings:** v6 · Variety Off · Max Mode Off (dưới 2:00) · Instrumental On · Vocal Gender — · Duration Auto · 50 / 50

**Kế hoạch gen:** 2–3 lượt × 10 credit. Đo BPM thật trên bản chọn trước khi viết timecode video.

---

## Bước 8. Tự soát trước khi giao

- [ ] Style Box: vocal đứng đầu (nếu có lời); mỗi descriptor mang thông tin riêng; có tempo, density, độ dài; không tên nghệ sĩ; không `no X`; dưới 1.000 ký tự.
- [ ] Exclude Styles: 2–4 phần tử trần, hoặc `(none)`.
- [ ] Lyrics Box: chỉ lời + tag; không ngoặc đơn; mọi section có performance cue; tối đa 3 descriptor ngoặc vuông mỗi section; kết bằng `[Outro]` + `[End]` (cue ngắn có thể chỉ `[End]`).
- [ ] Settings đủ: model đúng tên trong catalog, Variety Off, Max Mode quyết theo độ dài / Cover / Voice.
- [ ] Số section khớp thời lượng; BPM khớp bar map; tổng bar khớp độ dài spot.
- [ ] Không dùng `v6-mini` cho việc thương mại.

---

## Sửa sau khi gen

Khi người dùng báo bản gen không ưng, đọc `references/troubleshooting.md`: bảng triệu chứng → cách sửa, tiêu chí chấm bản gen, và mục ghi nhận thực tế. Mỗi lượt sửa chỉ đổi một biến, để biết thay đổi nào có tác dụng.

---

## Giới hạn kiến thức

Skill này rút gọn từ `suno-engineer` của repo bitwize-music-studio/claude-ai-music-skills (license CC0, bản hỗ trợ v6), đã bỏ toàn bộ phần MCP, override, track file, Generation Log và gate. Bản gốc trỏ tới các file tham chiếu không được đóng gói ở đây: danh sách 500+ genre, voice tags, instrumental tags, artist blocklist, pronunciation guide, slider range theo thể loại. Vì vậy:

- Chỉ coi các tag và quy tắc có trong skill này là điều đã biết.
- Tag, setting hay hành vi của Suno nằm ngoài skill thì nói rõ là chưa kiểm chứng và đề xuất gen thử, không trình bày như sự thật.
- Có phát hiện mới từ thực tế: đề nghị người dùng ghi vào mục "Ghi nhận thực tế" trong `references/troubleshooting.md` rồi upload lại skill.
