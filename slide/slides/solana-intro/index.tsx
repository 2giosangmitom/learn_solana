import React from "react";
import type { DesignSystem, Page, SlideMeta } from "@open-slide/core";
import { useSlidePageNumber } from "@open-slide/core";

export const design: DesignSystem = {
  palette: { bg: "#ffffff", text: "#14141f", accent: "#7C3AED" },
  fonts: {
    display: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    body: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  typeScale: { hero: 160, body: 36 },
  radius: 12,
};

const G = "#059669";
const P = "#7C3AED";
const B_ = "#1e88e5";
const muted = "#68687a";
const card = "rgba(20,20,31,0.035)";
const border = "rgba(20,20,31,0.09)";

const fill = { width: "100%", height: "100%", fontFamily: "var(--osd-font-body)" } as const;

const EASE_OUT = "cubic-bezier(0, 0, 0.2, 1)";
const EASE_IN = "cubic-bezier(0.4, 0, 1, 1)";

export const transition = {
  duration: 240,
  exit: { duration: 160, easing: EASE_IN, keyframes: [{ opacity: 1 }, { opacity: 0 }] },
  enter: {
    duration: 240,
    delay: 80,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
  },
};

/* ─── Anim ─── */

const a = (d = 0) => ({ animation: `su 0.5s ${d}s ease-out both` }) as React.CSSProperties;
const AF = `
@keyframes su{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes gf{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes pu{0%,100%{opacity:.4}50%{opacity:1}}
`;

/* ─── Components ─── */

const Anim = () => <style dangerouslySetInnerHTML={{ __html: AF }} />;

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 100px",
        fontSize: 18,
        color: muted,
      }}
    >
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: G,
            animation: "pu 2s ease-in-out infinite",
          }}
        />
        Tìm hiểu về Solana
      </span>
      <span>
        {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
};

const Eye = ({ children, c = G }: { children: React.ReactNode; c?: string }) => (
  <div
    style={{
      fontSize: 18,
      color: c,
      letterSpacing: "0.2em",
      fontWeight: 600,
      textTransform: "uppercase" as const,
    }}
  >
    {children}
  </div>
);

const H = ({
  children,
  s = 52,
  st,
}: {
  children: React.ReactNode;
  s?: number;
  st?: React.CSSProperties;
}) => (
  <h2
    style={{
      fontFamily: "var(--osd-font-display)",
      fontSize: s,
      fontWeight: 800,
      margin: 0,
      lineHeight: 1.15,
      color: "var(--osd-text)",
      ...st,
    }}
  >
    {children}
  </h2>
);

const B = ({ children, c = "#44444f" }: { children: React.ReactNode; c?: string }) => (
  <div style={{ fontSize: 22, lineHeight: 1.55, color: c }}>{children}</div>
);

const Hl = ({ children, c = "#14141f" }: { children: React.ReactNode; c?: string }) => (
  <strong style={{ color: c }}>{children}</strong>
);

const Card = ({
  t,
  tc = P,
  d = 0,
  children,
  st,
}: {
  t: string;
  tc?: string;
  d?: number;
  children: React.ReactNode;
  st?: React.CSSProperties;
}) => (
  <div
    style={{
      background: card,
      border: `1px solid ${border}`,
      borderRadius: 14,
      padding: "22px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      ...a(d),
      ...st,
    }}
  >
    <div style={{ fontSize: 26, fontWeight: 700, color: tc }}>{t}</div>
    {children}
  </div>
);

const Code = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      background: `${P}08`,
      borderRadius: 10,
      padding: "12px 16px",
      fontSize: 17,
      fontFamily: "monospace",
      color: "#555562",
      lineHeight: 1.6,
      marginTop: 4,
    }}
  >
    {children}
  </div>
);

/* ═══════════════════════════════ PAGES ═══════════════════════════════ */

/* 1 — COVER */
const Cover: Page = () => (
  <div
    style={{
      ...fill,
      background: "linear-gradient(160deg, #ffffff 0%, #f2edfc 40%, #eafaf3 75%, #ffffff 100%)",
      color: "var(--osd-text)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "0 140px",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye>KHÁM PHÁ BLOCKCHAIN HIỆU SUẤT CAO</Eye>
    </div>
    <h1
      style={{
        fontFamily: "var(--osd-font-display)",
        fontSize: 150,
        fontWeight: 900,
        margin: "36px 0",
        lineHeight: 1.05,
        color: "var(--osd-text)",
        ...a(0.15),
      }}
    >
      Tìm hiểu về{" "}
      <span
        style={{
          background: `linear-gradient(90deg,${P},${G})`,
          backgroundSize: "200% auto",
          animation: "gf 4s ease infinite, su 0.5s 0.15s ease-out both",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Solana
      </span>
    </h1>
    <p style={{ fontSize: 30, color: muted, maxWidth: 950, lineHeight: 1.5, ...a(0.3) }}>
      Từ hiệu năng, cơ chế đồng thuận đến Account, Program và Token.
    </p>
    <Footer />
  </div>
);

/* 2 — AGENDA */
const Agenda: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 140px",
      display: "flex",
      flexDirection: "column",
      gap: 24,
      justifyContent: "center",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye>NỘI DUNG</Eye>
    </div>
    {[
      ["01", "Giới thiệu Solana", "Solana là gì, hiệu năng, cơ chế đồng thuận", B_, 0.16],
      ["02", "Account", "Đơn vị lưu trạng thái — cấu trúc, loại, quyền sở hữu", P, 0.23],
      [
        "03",
        "Program, PDA & Instruction",
        "Chương trình on-chain, địa chỉ suy ra, cách gọi lệnh",
        P,
        0.3,
      ],
      ["04", "Token", "Token Program, Mint Account, Token Account & ATA", G, 0.37],
    ].map(([n, ti, de, c, dl]) => (
      <div
        key={n as string}
        style={{ display: "flex", gap: 26, alignItems: "flex-start", ...a(dl as number) }}
      >
        <div
          style={{
            minWidth: 52,
            height: 52,
            borderRadius: 13,
            background: `${c}12`,
            border: `1px solid ${c}33`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 23,
            fontWeight: 700,
            color: c as string,
          }}
        >
          {n}
        </div>
        <div>
          <div style={{ fontSize: 31, fontWeight: 700 }}>{ti}</div>
          <div style={{ fontSize: 20, color: muted, marginTop: 3 }}>{de}</div>
        </div>
      </div>
    ))}
    <Footer />
  </div>
);

/* ─── PART I: GIỚI THIỆU SOLANA ─── */

/* 3 — SECTION: GIỚI THIỆU */
const SecIntro: Page = () => (
  <div
    style={{
      ...fill,
      background: "linear-gradient(135deg, #ffffff 0%, #eaf4fd 50%, #ffffff 100%)",
      color: "var(--osd-text)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "0 140px",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={B_}>PHẦN I</Eye>
    </div>
    <H s={110} st={{ margin: "36px 0 0", color: B_, ...a(0.15) }}>
      Giới thiệu Solana
    </H>
    <p
      style={{
        fontSize: 28,
        color: muted,
        marginTop: 24,
        maxWidth: 700,
        lineHeight: 1.5,
        ...a(0.3),
      }}
    >
      Solana là gì, hiệu năng ra sao, và vận hành đồng thuận thế nào?
    </p>
    <Footer />
  </div>
);

/* 4 — SOLANA LÀ GÌ */
const PgWhatIsSolana: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={B_}>TỔNG QUAN</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Solana là gì?
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Blockchain layer 1" tc={B_} d={0.15}>
          <B>
            Ra mắt năm 2020, được thiết kế để xử lý khối lượng giao dịch lớn mà không cần Layer 2.
          </B>
          <B>
            Mục tiêu: một blockchain đơn chuỗi (monolithic) vừa nhanh, vừa rẻ, vừa phi tập trung.
          </B>
        </Card>
        <Card t="Kiến trúc khác biệt" tc={B_} d={0.22}>
          <B>
            Thay vì xử lý giao dịch tuần tự như Bitcoin/Ethereum, Solana xử lý song song nhờ biết
            trước dữ liệu mỗi giao dịch sẽ đọc/ghi.
          </B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Ứng dụng thực tế" tc={G} d={0.18}>
          <B>
            DeFi, thanh toán, NFT, gaming, DePIN — mọi thứ đều là program chạy trên cùng một máy
            trạng thái toàn cục.
          </B>
        </Card>
        <Card t="Viết bằng Rust" tc={G} d={0.25}>
          <B>
            Validator client viết chủ yếu bằng Rust; program on-chain phổ biến cũng dùng Rust, biên
            dịch sang SBF bytecode.
          </B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* 5 — HIỆU NĂNG */
const PgPerformance: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={B_}>HIỆU NĂNG</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Vì sao Solana nhanh?
    </H>
    <div
      style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18, marginBottom: 24 }}
    >
      {[
        ["5,000+", "TPS thực tế"],
        ["400ms", "Thời gian khối"],
        ["<1s", "Finality"],
        ["~$0.00025", "Phí / giao dịch"],
      ].map(([v, l], i) => (
        <div
          key={l}
          style={{
            background: `${G}08`,
            border: `1px solid ${G}30`,
            borderRadius: 14,
            padding: "22px",
            textAlign: "center",
            ...a(0.15 + i * 0.06),
          }}
        >
          <div style={{ fontSize: 38, fontWeight: 900, color: G }}>{v}</div>
          <div style={{ fontSize: 18, color: "#44444f", marginTop: 4 }}>{l}</div>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <Card t="Thực thi song song" tc={B_} d={0.4} st={{ flex: 1 }}>
        <B>
          Mỗi giao dịch khai báo trước account sẽ đọc/ghi → runtime (Sealevel) lập lịch chạy đồng
          thời các giao dịch không xung đột trên nhiều lõi CPU.
        </B>
      </Card>
      <Card t="Mã máy gốc, không thông dịch" tc={B_} d={0.47} st={{ flex: 1 }}>
        <B>
          Program biên dịch sẵn ra bytecode SBF chạy gần với tốc độ mã máy, khác với EVM phải thông
          dịch từng opcode.
        </B>
      </Card>
    </div>
    <Footer />
  </div>
);

/* 6 — CƠ CHẾ ĐỒNG THUẬN */
const PgConsensus: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={B_}>ĐỒNG THUẬN</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Cơ chế đồng thuận — PoH & Tower BFT
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Proof of History (PoH)" tc={B_} d={0.15}>
          <B>
            Không phải cơ chế đồng thuận — là một đồng hồ mật mã: hàm băm liên tục tạo ra chuỗi giá
            trị chứng minh thời gian đã trôi qua.
          </B>
          <Code>
            hash(output) → output tiếp theo
            <br />→ vị trí trong chuỗi = mốc thời gian
          </Code>
        </Card>
        <Card t="Vai trò của PoH" tc={B_} d={0.22}>
          <B>
            Giúp cả mạng đồng ý thứ tự giao dịch mà không cần chờ trao đổi thông điệp qua lại nhiều
            vòng.
          </B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Proof of Stake + Tower BFT" tc={G} d={0.18}>
          <B>
            Validator stake SOL để tham gia; leader được chọn xoay vòng theo lịch cố định (leader
            schedule).
          </B>
          <B>
            Tower BFT là biến thể PBFT dùng PoH làm đồng hồ chung → validator vote nhanh hơn, hội tụ
            (finalize) nhanh hơn.
          </B>
        </Card>
        <Card t="An toàn mạng" tc={G} d={0.25}>
          <B>
            Validator vote sai hoặc gian lận có thể bị slashing — mất một phần cổ phần đã stake.
          </B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* ─── PART II: ACCOUNT ─── */

/* 7 — SECTION: ACCOUNT */
const SecAccount: Page = () => (
  <div
    style={{
      ...fill,
      background: "linear-gradient(135deg, #ffffff 0%, #f3edfc 50%, #ffffff 100%)",
      color: "var(--osd-text)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "0 140px",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={P}>PHẦN II</Eye>
    </div>
    <H s={120} st={{ margin: "36px 0 0", color: P, ...a(0.15) }}>
      Account
    </H>
    <p
      style={{
        fontSize: 28,
        color: muted,
        marginTop: 24,
        maxWidth: 700,
        lineHeight: 1.5,
        ...a(0.3),
      }}
    >
      Đơn vị dữ liệu cơ bản — mọi trạng thái trên Solana đều nằm trong account
    </p>
    <Footer />
  </div>
);

/* 8 — ACCOUNT LÀ GÌ */
const PgAccountBasics: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={P}>ACCOUNT</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Account là gì?
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Key-value store" tc={P} d={0.15}>
          <B>
            Solana lưu toàn bộ trạng thái trong account — mỗi key là địa chỉ 32-byte, value là
            account.
          </B>
          <B>Địa chỉ có thể là public key (Ed25519) hoặc Program Derived Address (PDA).</B>
        </Card>
        <Card t="Giới hạn" tc={P} d={0.22}>
          <B>Kích thước data tối đa 10MB mỗi account.</B>
          <B>
            Phải giữ số dư lamport tối thiểu tỉ lệ với dung lượng data để tồn tại on-chain
            (rent-exempt).
          </B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="5 trường của mọi account" tc={P} d={0.18}>
          <B>
            <Hl>lamports:</Hl> số dư SOL (1 SOL = 1 tỷ lamport)
          </B>
          <B>
            <Hl>data:</Hl> byte lưu trạng thái tùy loại account
          </B>
          <B>
            <Hl>owner:</Hl> program duy nhất được sửa data
          </B>
          <B>
            <Hl>executable:</Hl> account có phải là program không
          </B>
          <B>
            <Hl>rent_epoch:</Hl> trường lịch sử, không còn tác dụng thực tế
          </B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* 9 — LOẠI ACCOUNT */
const PgAccountTypes: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={P}>ACCOUNT</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Các loại Account
    </H>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20, flex: 1 }}>
      <Card t="Wallet / System Account" tc={P} d={0.15}>
        <B>Do System Program sở hữu, chỉ giữ SOL, không có data tùy chỉnh.</B>
        <B>Đây là loại account của ví thông thường.</B>
      </Card>
      <Card t="Program Account" tc={P} d={0.22}>
        <B>Chứa mã đã biên dịch (SBF), cờ executable = true.</B>
        <B>Bản thân program không lưu trạng thái ghi được.</B>
      </Card>
      <Card t="Data Account" tc={G} d={0.29}>
        <B>
          Do một program sở hữu, lưu trạng thái của program đó — ví dụ Token Account, tài khoản NFT.
        </B>
      </Card>
      <Card t="Sysvar" tc={G} d={0.36}>
        <B>Account đặc biệt chứa dữ liệu toàn mạng: clock, rent, epoch schedule...</B>
      </Card>
    </div>
    <Footer />
  </div>
);

/* 10 — QUYỀN SỞ HỮU */
const PgOwnership: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={P}>ACCOUNT</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Quy tắc sở hữu (Ownership)
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Owner quyết định quyền sửa" tc={P} d={0.15}>
          <B>Chỉ program owner của một account mới được sửa data hoặc trừ lamports.</B>
          <B>Bất kỳ program nào cũng có thể cộng lamports vào một account có thể ghi (writable).</B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Vì sao quan trọng?" tc={G} d={0.22}>
          <B>
            Cơ chế này là nền tảng bảo mật: một program không thể chỉnh sửa data account thuộc
            program khác.
          </B>
          <B>
            Token Account do Token Program sở hữu — chỉ Token Program mới thay đổi được số dư token.
          </B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* ─── PART III: PROGRAM, PDA & INSTRUCTION ─── */

/* 11 — SECTION: PROGRAM */
const SecProgram: Page = () => (
  <div
    style={{
      ...fill,
      background: "linear-gradient(135deg, #ffffff 0%, #eaf2fb 35%, #f3edfc 70%, #ffffff 100%)",
      color: "var(--osd-text)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "0 140px",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={P}>PHẦN III</Eye>
    </div>
    <H s={90} st={{ margin: "36px 0 0", color: P, ...a(0.15) }}>
      Program, PDA & Instruction
    </H>
    <p
      style={{
        fontSize: 28,
        color: muted,
        marginTop: 24,
        maxWidth: 800,
        lineHeight: 1.5,
        ...a(0.3),
      }}
    >
      Cách logic chạy trên Solana và cách các account tương tác với nhau
    </p>
    <Footer />
  </div>
);

/* 12 — PROGRAM */
const PgPrograms: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={P}>PROGRAM</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Program là gì?
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Chương trình phi trạng thái" tc={P} d={0.15}>
          <B>
            Program là account chứa mã thực thi (executable = true), không tự lưu trạng thái ghi
            được.
          </B>
          <B>
            Nhận vào danh sách account + dữ liệu instruction, xử lý, rồi ghi kết quả vào các account
            đó.
          </B>
        </Card>
        <Card t="Native vs on-chain" tc={P} d={0.22}>
          <B>
            <Hl>Native program:</Hl> tích hợp sẵn trong validator (System Program, Vote Program...)
          </B>
          <B>
            <Hl>On-chain program:</Hl> do developer viết (thường bằng Rust), deploy lên mạng
          </B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Upgradeable & immutable" tc={G} d={0.18}>
          <B>
            Program mặc định có thể nâng cấp bởi một upgrade authority; có thể "khóa" (immutable) để
            không sửa được nữa.
          </B>
        </Card>
        <Card t="Anchor Framework" tc={G} d={0.25}>
          <B>
            Framework phổ biến giúp viết program Rust ngắn gọn hơn: tự sinh macro kiểm tra account,
            deserialize data.
          </B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* 13 — INSTRUCTION & TRANSACTION */
const PgInstructions: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={P}>INSTRUCTION</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Instruction & Transaction
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Instruction là gì?" tc={P} d={0.15}>
          <B>Đơn vị lệnh nhỏ nhất gửi tới một program, gồm 3 phần:</B>
          <B>
            <Hl>program_id:</Hl> program nào sẽ xử lý
          </B>
          <B>
            <Hl>accounts:</Hl> danh sách account cần đọc/ghi, đánh dấu signer/writable
          </B>
          <B>
            <Hl>data:</Hl> byte dữ liệu — thường là mã lệnh + tham số
          </B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Transaction = nhiều instruction" tc={G} d={0.18}>
          <B>
            Một transaction có thể gói nhiều instruction, thực thi nguyên tử: tất cả thành công hoặc
            tất cả bị hoàn tác.
          </B>
          <B>Kích thước tối đa 1,232 byte mỗi transaction.</B>
        </Card>
        <Card t="Khai báo trước account" tc={G} d={0.25}>
          <B>
            Vì mọi account cần dùng phải khai báo ngay trong transaction, runtime biết trước
            instruction nào xung đột → lập lịch song song được.
          </B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* 14 — PDA */
const PgPDA: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={P}>PDA</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Program Derived Address (PDA)
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Địa chỉ không có khóa riêng" tc={P} d={0.15}>
          <B>
            PDA được suy ra (derive) từ một hoặc nhiều "seed" + program_id, nằm ngoài đường cong
            Ed25519 nên không ai tạo được private key tương ứng.
          </B>
          <Code>
            PDA = derive(seeds, program_id)
            <br />→ luôn ra cùng 1 địa chỉ, không có keypair
          </Code>
        </Card>
        <Card t="Vì sao cần PDA?" tc={P} d={0.22}>
          <B>
            Cho phép program "sở hữu" và tự ký thay cho một account — ví dụ kho lưu trữ, vault, hoặc
            token account mặc định.
          </B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Cross-Program Invocation (CPI)" tc={G} d={0.18}>
          <B>
            Program A có thể gọi program B trong cùng transaction — gọi là CPI, lồng tối đa 4 cấp.
          </B>
          <B>
            <Hl>invoke_signed:</Hl> cho phép program ký thay PDA của chính nó khi thực hiện CPI.
          </B>
        </Card>
        <Card t="Ví dụ thực tế" tc={G} d={0.25}>
          <B>
            Associated Token Account (ATA) chính là một PDA suy ra từ địa chỉ ví + địa chỉ mint.
          </B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* ─── PART IV: TOKEN ─── */

/* 15 — SECTION: TOKEN */
const SecToken: Page = () => (
  <div
    style={{
      ...fill,
      background: "linear-gradient(135deg, #ffffff 0%, #eafaf3 50%, #ffffff 100%)",
      color: "var(--osd-text)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "0 140px",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={G}>PHẦN IV</Eye>
    </div>
    <H s={120} st={{ margin: "36px 0 0", color: G, ...a(0.15) }}>
      Token
    </H>
    <p
      style={{
        fontSize: 28,
        color: muted,
        marginTop: 24,
        maxWidth: 700,
        lineHeight: 1.5,
        ...a(0.3),
      }}
    >
      Token trên Solana chỉ là các account đặc biệt do Token Program quản lý
    </p>
    <Footer />
  </div>
);

/* 16 — TOKEN PROGRAM & MINT ACCOUNT */
const PgMintAccount: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={G}>TOKEN</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Token Program & Mint Account
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Token Program" tc={G} d={0.15}>
          <B>Chứa toàn bộ logic instruction để tạo, chuyển, đốt token — cả fungible lẫn NFT.</B>
          <B>
            2 phiên bản: Token Program gốc và Token-2022 (Token Extensions) mở rộng thêm tính năng.
          </B>
        </Card>
        <Card t="Mint Account là gì?" tc={G} d={0.22}>
          <B>
            Mỗi token được nhận diện bằng địa chỉ Mint Account riêng — hoạt động như bộ đếm toàn cục
            cho token đó.
          </B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Dữ liệu trong Mint Account" tc={G} d={0.18}>
          <B>
            <Hl>supply:</Hl> tổng cung hiện có
          </B>
          <B>
            <Hl>decimals:</Hl> độ chính xác thập phân
          </B>
          <B>
            <Hl>mint_authority:</Hl> ai được phép tạo thêm token
          </B>
          <B>
            <Hl>freeze_authority:</Hl> ai được phép đóng băng token account
          </B>
          <Code>
            spl-token create-token
            <br />→ tạo Mint Account mới, supply = 0
          </Code>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* 17 — TOKEN ACCOUNT */
const PgTokenAccount: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={G}>TOKEN</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Token Account
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Theo dõi quyền sở hữu" tc={G} d={0.15}>
          <B>
            Mint Account đại diện cho cả loại token — Token Account theo dõi số dư của từng người sở
            hữu.
          </B>
        </Card>
        <Card t="Dữ liệu trong Token Account" tc={G} d={0.22}>
          <B>
            <Hl>mint:</Hl> token account này thuộc mint nào
          </B>
          <B>
            <Hl>owner:</Hl> ai được quyền chuyển token đi
          </B>
          <B>
            <Hl>amount:</Hl> số lượng token đang giữ
          </B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Mỗi ví — mỗi mint — một token account" tc={G} d={0.18}>
          <B>Ví muốn giữ token nào thì cần một Token Account riêng cho mint đó.</B>
          <B>
            Một ví có thể có nhiều Token Account cho cùng một mint, nhưng mỗi Token Account chỉ
            thuộc một owner và một mint.
          </B>
        </Card>
        <Card t="Lưu ý" tc={P} d={0.25}>
          <B>
            owner của Token Account (ví chủ sở hữu) khác với owner cấp chương trình (luôn là Token
            Program).
          </B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* 18 — ASSOCIATED TOKEN ACCOUNT */
const PgATA: Page = () => (
  <div
    style={{
      ...fill,
      background: "var(--osd-bg)",
      color: "var(--osd-text)",
      padding: "80px 120px",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye c={G}>TOKEN</Eye>
    </div>
    <H s={52} st={{ margin: "14px 0 24px", ...a(0.1) }}>
      Associated Token Account (ATA)
    </H>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Token Account 'mặc định'" tc={G} d={0.15}>
          <B>
            ATA là Token Account có địa chỉ được suy ra (derive) từ địa chỉ ví + địa chỉ mint —
            chính là một PDA.
          </B>
          <B>Nhờ vậy ai cũng tính được địa chỉ token account của một ví mà không cần tra cứu.</B>
        </Card>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <Card t="Cách tạo" tc={G} d={0.18}>
          <B>
            Associated Token Program dùng CPI để gọi System Program tạo account, rồi gọi Token
            Program khởi tạo dữ liệu.
          </B>
          <Code>
            ATA = derive(owner, mint)
            <br />→ luôn ra cùng 1 địa chỉ
          </Code>
        </Card>
        <Card t="Ghi nhớ" tc={P} d={0.25}>
          <B>Mỗi ví cần ATA riêng cho từng mint muốn giữ — nhưng địa chỉ luôn đoán trước được.</B>
        </Card>
      </div>
    </div>
    <Footer />
  </div>
);

/* 19 — CLOSING */
const Closing: Page = () => (
  <div
    style={{
      ...fill,
      background: "linear-gradient(160deg, #ffffff 0%, #f2edfc 40%, #eafaf3 75%, #ffffff 100%)",
      color: "var(--osd-text)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "0 140px",
    }}
  >
    <Anim />
    <div style={a(0)}>
      <Eye>TÓM TẮT</Eye>
    </div>
    <H s={72} st={{ margin: "28px 0", ...a(0.1) }}>
      Từ hiệu năng đến Account & Token
    </H>
    <div
      style={{
        display: "flex",
        gap: 20,
        marginBottom: 36,
        flexWrap: "wrap",
        justifyContent: "center",
        ...a(0.2),
      }}
    >
      {[
        ["⚡", "Hiệu năng", "Song song + PoH giúp Solana đạt 5,000+ TPS", B_],
        ["🗂", "Account", "32-byte address, 5 trường dữ liệu", P],
        ["⚙️", "Program & PDA", "Logic on-chain gọi qua instruction, CPI, PDA", P],
        ["🪙", "Mint & Token", "Mint Account đại diện token, ATA suy ra từ owner + mint", G],
      ].map(([ic, ti, de, c], i) => (
        <div
          key={ti as string}
          style={{
            background: card,
            border: `1px solid ${c}33`,
            borderRadius: 14,
            padding: "20px 22px",
            minWidth: 210,
            maxWidth: 260,
            ...a(0.25 + i * 0.07),
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>{ic}</div>
          <div style={{ fontSize: 21, fontWeight: 700, color: c as string, marginBottom: 6 }}>
            {ti}
          </div>
          <div style={{ fontSize: 17, color: "#44444f", lineHeight: 1.5 }}>{de}</div>
        </div>
      ))}
    </div>
    <p style={{ fontSize: 26, color: muted, maxWidth: 820, lineHeight: 1.5, ...a(0.5) }}>
      Hiểu Account, Program và Token là hiểu nền tảng của mọi thứ khác trên{" "}
      <span style={{ color: G }}>Solana</span>.
    </p>
    <Footer />
  </div>
);

/* ═══════════════════════════════ EXPORT ═══════════════════════════════ */

export const meta: SlideMeta = {
  title: "Tìm hiểu về Solana",
  createdAt: "2026-07-03T00:00:00.000Z",
};

export default [
  Cover,
  Agenda,
  /* Part I: Giới thiệu */
  SecIntro,
  PgWhatIsSolana,
  PgPerformance,
  PgConsensus,
  /* Part II: Account */
  SecAccount,
  PgAccountBasics,
  PgAccountTypes,
  PgOwnership,
  /* Part III: Program, PDA & Instruction */
  SecProgram,
  PgPrograms,
  PgInstructions,
  PgPDA,
  /* Part IV: Token */
  SecToken,
  PgMintAccount,
  PgTokenAccount,
  PgATA,
] satisfies Page[];
