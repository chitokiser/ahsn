"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Camera, CheckCircle2, XCircle } from "lucide-react";
import { EVENTS } from "@/lib/data";

type Checkin = { memberNo: string; at: string; ok: boolean };

// 회원증 QR 형식: AHN|<회원번호>|<30초 슬롯>
function verify(raw: string): { ok: boolean; memberNo: string } {
  const parts = raw.trim().split("|");
  if (parts.length !== 3 || parts[0] !== "AHN") return { ok: false, memberNo: raw.slice(0, 20) };
  const slot = Number(parts[2]);
  const nowSlot = Math.floor(Date.now() / 1000 / 30);
  // 현재 슬롯 ±1 (최대 약 60초) 허용. 운영 시 서버에서 HMAC 서명까지 검증.
  return { ok: Math.abs(nowSlot - slot) <= 1, memberNo: parts[1] };
}

export default function AttendancePage() {
  const [eventId, setEventId] = useState(EVENTS[0].id);
  const [list, setList] = useState<Checkin[]>([]);
  const [manual, setManual] = useState("");
  const [scanning, setScanning] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const record = (raw: string) => {
    const r = verify(raw);
    const at = new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setList((l) => (r.ok && l.some((c) => c.ok && c.memberNo === r.memberNo) ? l : [{ memberNo: r.memberNo, at, ok: r.ok }, ...l]));
    setMsg(r.ok ? `${r.memberNo} 출석 완료` : "유효하지 않거나 만료된 QR입니다.");
  };

  const stop = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setScanning(false);
  };

  useEffect(() => stop, []);

  const start = async () => {
    // BarcodeDetector는 Android Chrome 등에서 지원. 미지원 시 수동 입력 사용.
    const BD = (window as unknown as { BarcodeDetector?: new (o: { formats: string[] }) => { detect: (v: HTMLVideoElement) => Promise<{ rawValue: string }[]> } }).BarcodeDetector;
    if (!BD) {
      setMsg("이 브라우저는 카메라 QR 인식을 지원하지 않습니다. Android Chrome을 사용하거나 아래에 코드를 입력하세요.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      setScanning(true);
      const video = videoRef.current!;
      video.srcObject = stream;
      await video.play();
      const detector = new BD({ formats: ["qr_code"] });
      let last = "";
      const loop = async () => {
        if (!streamRef.current) return;
        try {
          const codes = await detector.detect(video);
          if (codes[0] && codes[0].rawValue !== last) {
            last = codes[0].rawValue;
            record(last);
          }
        } catch {
          /* 프레임 오류 무시 */
        }
        requestAnimationFrame(loop);
      };
      loop();
    } catch {
      setMsg("카메라 권한이 필요합니다.");
    }
  };

  const okCount = list.filter((c) => c.ok).length;

  return (
    <div className="container-page max-w-lg py-6">
      <Link href="/admin" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500"><ArrowLeft size={16} /> 관리자</Link>
      <h1 className="text-xl font-bold text-navy-800">현장 QR 출석 체크</h1>
      <select value={eventId} onChange={(e) => { setEventId(e.target.value); setList([]); }} className="input mt-3">
        {EVENTS.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
      </select>

      <div className="card mt-4 p-3">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-navy-900">
          <video ref={videoRef} className={`h-full w-full object-cover ${scanning ? "" : "hidden"}`} playsInline muted />
          {!scanning && (
            <div className="flex h-full flex-col items-center justify-center text-navy-100">
              <Camera size={40} />
              <p className="mt-2 text-sm">회원증 QR을 비춰주세요</p>
            </div>
          )}
          {scanning && <div className="pointer-events-none absolute inset-10 rounded-xl border-4 border-gold-500/80" />}
        </div>
        <button onClick={scanning ? stop : start} className={`mt-3 w-full ${scanning ? "btn-outline" : "btn-primary"}`}>{scanning ? "스캔 중지" : "카메라로 스캔 시작"}</button>
        <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (manual) { record(manual); setManual(""); } }}>
          <input value={manual} onChange={(e) => setManual(e.target.value)} placeholder="QR 값 수동 입력 (AHN|...)" className="input" />
          <button className="btn-outline shrink-0">확인</button>
        </form>
        {msg && <p className="mt-3 rounded-md bg-slate-100 p-2 text-center text-sm text-slate-700">{msg}</p>}
      </div>

      <p className="mt-6 text-sm text-slate-600">출석 <b className="text-navy-800">{okCount}</b>명</p>
      <ul className="card mt-2 divide-y divide-slate-100 p-0">
        {list.length === 0 && <li className="px-4 py-6 text-center text-sm text-slate-400">아직 출석 기록이 없습니다.</li>}
        {list.map((c, i) => (
          <li key={i} className="flex items-center gap-3 px-4 py-2.5 text-sm">
            {c.ok ? <CheckCircle2 size={18} className="text-emerald-600" /> : <XCircle size={18} className="text-accent-red" />}
            <span className="flex-1 font-mono">{c.memberNo}</span>
            <span className="text-xs text-slate-400">{c.at}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
