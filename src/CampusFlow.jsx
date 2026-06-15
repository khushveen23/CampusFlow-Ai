import { useState, useEffect, useRef } from "react";

// ── MOCK DATA ─────────────────────────────────────────────────────────────────
const NOTICES = [
  { id:1, source:"whatsapp", channel:"CS 3rd Year",
    text:"DBMS assignment 3 submission deadline extended to tomorrow 11:59pm. Upload on Moodle only. No email submissions accepted.",
    time:"8:22 AM", urgent:true, tags:["deadline","academic"] },
  { id:2, source:"email", channel:"Placement Cell",
    text:"Amazon pre-placement talk TODAY at 4pm in Seminar Hall A. Mandatory for all 3rd year CS. Formal dress code. Carry college ID.",
    time:"7:00 AM", urgent:true, tags:["event","placement"] },
  { id:3, source:"hostel", channel:"Hostel Admin",
    text:"Water supply off from 10am to 2pm on 14th June for pipeline maintenance work. Please store water accordingly.",
    time:"Yesterday", urgent:false, tags:["hostel","notice"] },
  { id:4, source:"whatsapp", channel:"OS Study Group",
    text:"Chapter 7 & 8 confirmed for tomorrow's internal. Process synchronization, deadlocks, memory management. Practice past questions from 2022-23.",
    time:"10:45 PM", urgent:true, tags:["exam","study"] },
  { id:5, source:"email", channel:"Dr. Sharma – CN",
    text:"CN lab session on Friday is shifted to Lab 2 (Ground Floor). Bring your own LAN cable. Experiment 6: TCP socket programming.",
    time:"2:30 PM", urgent:false, tags:["schedule","lab"] },
  { id:6, source:"notice_board", channel:"College Notice Board",
    text:"Cultural fest 'Euphoria 2025' registrations open till June 20. Solo events: singing, dance, stand-up. Team events: hackathon, quiz bowl.",
    time:"Yesterday", urgent:false, tags:["event","extracurricular"] },
  { id:7, source:"whatsapp", channel:"Mini Project Group",
    text:"Final presentation rescheduled to next Monday 10am. Dr. Patel wants PPT + live demo + 2-page abstract submitted by Sunday midnight.",
    time:"3:15 PM", urgent:true, tags:["deadline","project"] },
  { id:8, source:"email", channel:"Library",
    text:"E-resources portal updated. IEEE Xplore and Springer access renewed for 2025-26. Login with institute email for off-campus access.",
    time:"Yesterday", urgent:false, tags:["resources"] },
];

const TIMETABLE = [
  { day:"Mon", slot:"9:00",  subject:"DBMS",         room:"LH-2",  type:"lecture", color:"#5B4FE9" },
  { day:"Mon", slot:"11:00", subject:"OS Lab",        room:"Lab-3", type:"lab",     color:"#00A67D" },
  { day:"Mon", slot:"14:00", subject:"Maths",         room:"LH-1",  type:"lecture", color:"#D97706" },
  { day:"Tue", slot:"9:00",  subject:"CN",            room:"LH-4",  type:"lecture", color:"#7C3AED" },
  { day:"Tue", slot:"11:00", subject:"DBMS Lab",      room:"Lab-1", type:"lab",     color:"#5B4FE9" },
  { day:"Tue", slot:"14:00", subject:"Mini Project",  room:"Lab-2", type:"lab",     color:"#E84040" },
  { day:"Wed", slot:"9:00",  subject:"DBMS",          room:"LH-2",  type:"lecture", color:"#5B4FE9" },
  { day:"Wed", slot:"11:00", subject:"OS",            room:"LH-3",  type:"lecture", color:"#00A67D" },
  { day:"Wed", slot:"14:00", subject:"Elective",      room:"LH-5",  type:"lecture", color:"#9333EA" },
  { day:"Thu", slot:"9:00",  subject:"CN",            room:"LH-4",  type:"lecture", color:"#7C3AED" },
  { day:"Thu", slot:"11:00", subject:"Maths",         room:"LH-1",  type:"lecture", color:"#D97706" },
  { day:"Thu", slot:"14:00", subject:"OS",            room:"LH-3",  type:"lecture", color:"#00A67D" },
  { day:"Fri", slot:"9:00",  subject:"DBMS",          room:"LH-2",  type:"lecture", color:"#5B4FE9" },
  { day:"Fri", slot:"11:00", subject:"CN Lab",        room:"Lab-2", type:"lab",     color:"#7C3AED" },
  { day:"Fri", slot:"14:00", subject:"Sports/Games",  room:"Ground","type":"activity", color:"#059669" },
];

const ATTENDANCE = [
  { subject:"DBMS",         attended:18, total:22, percent:82, credits:4, safe:true  },
  { subject:"OS",           attended:16, total:22, percent:73, credits:4, safe:false },
  { subject:"CN",           attended:20, total:23, percent:87, credits:4, safe:true  },
  { subject:"Maths",        attended:15, total:20, percent:75, credits:3, safe:true  },
  { subject:"Mini Project", attended:8,  total:9,  percent:89, credits:2, safe:true  },
  { subject:"Elective",     attended:10, total:12, percent:83, credits:2, safe:true  },
];

const DEADLINES = [
  { task:"DBMS Assignment 3",    due:"Tomorrow 11:59pm", subject:"DBMS",        priority:"high"   },
  { task:"OS Internal Exam",     due:"Tomorrow 10:00am", subject:"OS",           priority:"high"   },
  { task:"Mini Project Abstract",due:"This Sunday",      subject:"Mini Project", priority:"medium" },
  { task:"CN Lab Report",        due:"Next Monday",      subject:"CN",           priority:"low"    },
];

const DAYS  = ["Mon","Tue","Wed","Thu","Fri"];
const SLOTS = ["9:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00"];

const SOURCE_META = {
  whatsapp:     { label:"WhatsApp",     color:"#25D366", bg:"#F0FDF4" },
  email:        { label:"Email",        color:"#5B4FE9", bg:"#EEF0FF" },
  hostel:       { label:"Hostel",       color:"#D97706", bg:"#FFFBEB" },
  notice_board: { label:"Notice Board", color:"#E84040", bg:"#FEF2F2" },
};

const CAMPUS_CONTEXT = `You are CampusBot, the AI assistant for CampusFlow — an AI-powered student operating system.
Today is Monday, June 16, 2025. The student is Priya Sharma, 3rd year Computer Science.

CURRENT NOTICES:
- DBMS Assignment 3 due tomorrow 11:59pm on Moodle
- Amazon placement talk TODAY at 4pm in Seminar Hall A — mandatory, formal dress
- Hostel water off 10am–2pm on 14th June (maintenance)
- OS internal exam tomorrow: Chapters 7 & 8 (process sync, deadlocks, memory management)
- CN Lab on Friday shifted to Lab 2 — bring LAN cable
- Mini Project final presentation: next Monday 10am (PPT + demo + 2-page abstract due Sunday midnight)

TODAY'S CLASSES (Monday):
- 9:00am — DBMS lecture, LH-2
- 11:00am — OS Lab, Lab-3
- 2:00pm — Maths lecture, LH-1

WEEKLY TIMETABLE: Mon/Wed/Fri DBMS 9am; Tue/Thu CN 9am; Tue DBMS Lab 11am; Fri CN Lab 11am; Mon OS Lab 11am; Wed/Thu OS 11am/2pm; Mon/Thu Maths.

ATTENDANCE STATUS:
- DBMS: 82% (18/22) — safe
- OS: 73% (16/22) — WARNING: 1 more absence risks debarment (below 75% threshold)
- CN: 87% (20/23) — safe
- Maths: 75% (15/20) — borderline safe
- Mini Project: 89% (8/9) — safe

UPCOMING DEADLINES:
1. DBMS Assignment 3 — tomorrow 11:59pm (HIGH)
2. OS Internal Exam — tomorrow 10am (HIGH)
3. Mini Project Abstract — this Sunday (MEDIUM)
4. CN Lab Report — next Monday (LOW)

Be concise, friendly, direct. Use bullet points for multiple items. Address student by name occasionally.`;

// ── COMPONENTS ───────────────────────────────────────────────────────────────
function Sidebar({ page, setPage, notifCount }) {
  const nav = [
    { id:"dashboard",  icon:"⊞",  label:"Dashboard"   },
    { id:"schedule",   icon:"📅", label:"My Schedule"  },
    { id:"chat",       icon:"💬", label:"CampusBot"    },
    { id:"notices",    icon:"📋", label:"Notices", badge: notifCount },
    { id:"deadlines",  icon:"⏰", label:"Deadlines"    },
    { id:"attendance", icon:"📊", label:"Attendance"   },
  ];
  return (
    <aside style={{ width:220, background:"#12112A", color:"#EEEDF5", display:"flex", flexDirection:"column", flexShrink:0, height:"100vh", position:"sticky", top:0 }}>
      <div style={{ padding:"22px 18px 18px", borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, background:"linear-gradient(135deg,#5B4FE9,#8B7FFF)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>⚡</div>
          <div>
            <div style={{ fontWeight:700, fontSize:15, letterSpacing:"-0.3px" }}>CampusFlow</div>
            <div style={{ fontSize:10, color:"#7B79A0", letterSpacing:"0.06em", textTransform:"uppercase" }}>Student OS</div>
          </div>
        </div>
      </div>

      <nav style={{ flex:1, padding:"10px 8px", overflowY:"auto" }}>
        {nav.map(item => (
          <button key={item.id} onClick={() => setPage(item.id)} style={{
            display:"flex", alignItems:"center", gap:10, width:"100%",
            padding:"9px 12px", borderRadius:8, border:"none", cursor:"pointer",
            background: page===item.id ? "rgba(91,79,233,0.22)" : "transparent",
            color: page===item.id ? "#A89DFF" : "#7B79A0",
            fontSize:13, fontWeight: page===item.id ? 600 : 400,
            transition:"all 0.15s", textAlign:"left", marginBottom:2, position:"relative"
          }}>
            <span style={{ fontSize:16, width:20, textAlign:"center" }}>{item.icon}</span>
            <span style={{ flex:1 }}>{item.label}</span>
            {item.badge > 0 && (
              <span style={{ background:"#E84040", color:"white", fontSize:10, fontWeight:700, padding:"1px 6px", borderRadius:10 }}>{item.badge}</span>
            )}
            {page===item.id && <span style={{ position:"absolute", left:0, top:"20%", bottom:"20%", width:3, background:"#5B4FE9", borderRadius:"0 2px 2px 0" }} />}
          </button>
        ))}
      </nav>

      <div style={{ padding:"14px 18px", borderTop:"1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, background:"linear-gradient(135deg,#5B4FE9,#8B7FFF)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13 }}>P</div>
          <div>
            <div style={{ fontSize:13, fontWeight:600 }}>Priya Sharma</div>
            <div style={{ fontSize:11, color:"#7B79A0" }}>CS · 3rd Year · Roll 21CS047</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function BriefLine({ text }) {
  const html = text
    .replace(/^[•\-*]\s*/,"")
    .replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>");
  return (
    <div style={{ display:"flex", gap:12, padding:"12px 0", borderBottom:"1px solid rgba(91,79,233,0.09)" }}>
      <div style={{ width:22, height:22, borderRadius:"50%", background:"rgba(91,79,233,0.1)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>
        <span style={{ color:"#5B4FE9", fontSize:12, fontWeight:700 }}>↗</span>
      </div>
      <p style={{ margin:0, fontSize:14, lineHeight:1.65, color:"#1A1840" }} dangerouslySetInnerHTML={{ __html:html }} />
    </div>
  );
}

// ── PAGES ─────────────────────────────────────────────────────────────────────
function Dashboard({ setPage }) {
  const [brief, setBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generate = async () => {
    setLoading(true);
    setBrief("");
    try {
      const noticeText = NOTICES.map(n=>`[${n.channel}] ${n.text}`).join("\n");
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-6", max_tokens:350,
          messages:[{ role:"user", content:`You are CampusFlow AI. Today is Monday June 16, 2025.
Student: Priya Sharma, 3rd year CS.

Campus notices:
${noticeText}

Generate EXACTLY 3 bullet points — the 3 most critical things Priya must do or know TODAY.
Rules:
- Start each with a bold action verb: **Submit**, **Attend**, **Study**, **Note**, **Prepare**
- Max 18 words per bullet
- No intro sentence. No conclusion. Just the 3 bullets.
- Prioritise deadlines, mandatory events, and exams.` }]
        })
      });
      const d = await r.json();
      setBrief(d.content[0].text);
    } catch {
      setBrief("• **Attend** Amazon placement talk today 4pm — Seminar Hall A, mandatory, formal dress.\n• **Submit** DBMS Assignment 3 by tomorrow 11:59pm on Moodle.\n• **Study** OS Chapters 7 & 8 — internal exam tomorrow morning.");
    }
    setLoading(false);
    setGenerated(true);
  };

  useEffect(() => { if (!generated) generate(); }, []);

  const todayClasses = TIMETABLE.filter(t => t.day==="Mon");
  const urgentNotices = NOTICES.filter(n => n.urgent);

  return (
    <div>
      {/* Header */}
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:24 }}>
        <div>
          <h1 style={{ margin:"0 0 4px", fontSize:24, fontWeight:700, letterSpacing:"-0.5px" }}>Good morning, Priya 👋</h1>
          <p style={{ margin:0, color:"#6B6990", fontSize:13 }}>Monday, June 16 · You have 3 urgent items today</p>
        </div>
        <button onClick={generate} style={{ padding:"8px 14px", background:"white", border:"1px solid #E0DEF4", borderRadius:8, fontSize:12, cursor:"pointer", color:"#5B4FE9", fontWeight:600, display:"flex", alignItems:"center", gap:6 }}>
          ↻ Refresh
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        {[
          { label:"Classes today",    value:todayClasses.length, color:"#5B4FE9", bg:"#EEF0FF" },
          { label:"Urgent notices",   value:urgentNotices.length, color:"#E84040", bg:"#FEF2F2" },
          { label:"Deadlines soon",   value:2, color:"#D97706", bg:"#FFFBEB" },
          { label:"Overall attendance", value:"81%", color:"#00A67D", bg:"#F0FDF4" },
        ].map((s,i) => (
          <div key={i} style={{ background:"white", borderRadius:12, padding:"14px 16px", border:"1px solid #E0DEF4" }}>
            <div style={{ fontSize:22, fontWeight:700, color:s.color }}>{s.value}</div>
            <div style={{ fontSize:12, color:"#9492A8", marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:18 }}>
        <div>
          {/* AI Brief */}
          <div style={{ background:"white", borderRadius:14, border:"1px solid #E0DEF4", overflow:"hidden", marginBottom:18 }}>
            <div style={{ height:3, background:"linear-gradient(90deg, #5B4FE9, #8B7FFF, #00A67D)" }} />
            <div style={{ padding:"18px 22px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
                <div style={{ width:7, height:7, background:"#5B4FE9", borderRadius:"50%" }} />
                <span style={{ fontSize:11, fontWeight:700, color:"#5B4FE9", letterSpacing:"0.08em", textTransform:"uppercase" }}>AI Daily Brief</span>
                <span style={{ fontSize:11, color:"#9492A8" }}>· generated just now</span>
              </div>
              {loading ? (
                <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 0", color:"#9492A8", fontSize:13 }}>
                  <div style={{ width:16, height:16, border:"2px solid #E0DEF4", borderTopColor:"#5B4FE9", borderRadius:"50%", animation:"spin 0.7s linear infinite" }} />
                  Reading your notices and generating brief...
                </div>
              ) : (
                <div>
                  {brief.split("\n").filter(l=>l.trim()).map((line,i)=>(
                    <div key={i} style={{ display:"flex", gap:12, padding:"11px 0", borderBottom: i<2 ? "1px solid rgba(91,79,233,0.08)" : "none" }}>
                      <div style={{ width:22, height:22, borderRadius:"50%", background:"rgba(91,79,233,0.1)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>
                        <span style={{ color:"#5B4FE9", fontSize:11, fontWeight:700 }}>↗</span>
                      </div>
                      <p style={{ margin:0, fontSize:14, lineHeight:1.65, color:"#1A1840" }}
                         dangerouslySetInnerHTML={{ __html: line.replace(/^[•\-*]\s*/,"").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>") }} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Today's Classes */}
          <div style={{ background:"white", borderRadius:14, border:"1px solid #E0DEF4", padding:"18px 22px", marginBottom:18 }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
              <span style={{ fontWeight:700, fontSize:14 }}>Today's classes</span>
              <button onClick={()=>setPage("schedule")} style={{ background:"none", border:"none", color:"#5B4FE9", fontSize:12, cursor:"pointer", fontWeight:600 }}>Full schedule →</button>
            </div>
            {todayClasses.map((cls,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom: i<todayClasses.length-1 ? "1px solid #F0EFF8" : "none" }}>
                <div style={{ width:4, height:44, background:cls.color, borderRadius:2, flexShrink:0 }} />
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:14 }}>{cls.subject}</div>
                  <div style={{ fontSize:12, color:"#9492A8", marginTop:2 }}>{cls.slot} · {cls.room}</div>
                </div>
                <span style={{ fontSize:11, padding:"3px 8px", borderRadius:20, fontWeight:600,
                  background: cls.type==="lab" ? "#F0FDF4" : "#EEF0FF",
                  color: cls.type==="lab" ? "#00A67D" : "#5B4FE9" }}>{cls.type}</span>
              </div>
            ))}
          </div>

          {/* Recent Notices */}
          <div style={{ background:"white", borderRadius:14, border:"1px solid #E0DEF4", padding:"18px 22px" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
              <span style={{ fontWeight:700, fontSize:14 }}>Recent notices</span>
              <button onClick={()=>setPage("notices")} style={{ background:"none", border:"none", color:"#5B4FE9", fontSize:12, cursor:"pointer", fontWeight:600 }}>View all →</button>
            </div>
            {NOTICES.slice(0,4).map((n,i) => {
              const src = SOURCE_META[n.source];
              return (
                <div key={i} style={{ display:"flex", gap:10, padding:"10px 0", borderBottom: i<3 ? "1px solid #F0EFF8" : "none" }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:src.color, marginTop:5, flexShrink:0 }} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:11, color:"#9492A8", marginBottom:3 }}>{src.label} · {n.channel} · {n.time}</div>
                    <div style={{ fontSize:13, lineHeight:1.5, overflow:"hidden", textOverflow:"ellipsis", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical" }}>{n.text}</div>
                  </div>
                  {n.urgent && <span style={{ fontSize:10, background:"#FEF2F2", color:"#E84040", padding:"2px 6px", borderRadius:4, fontWeight:700, flexShrink:0, height:"fit-content" }}>!</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel */}
        <div>
          {/* Nudges */}
          <div style={{ background:"white", borderRadius:14, border:"1px solid #E0DEF4", padding:"18px", marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, color:"#9492A8", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:14 }}>Action required</div>
            {[
              { type:"danger",   icon:"⚠️", label:"OS Attendance", text:"73% — skip once more and you risk debarment." },
              { type:"deadline", icon:"⏰", label:"DBMS due tonight",text:"Assignment 3 closes at 11:59pm on Moodle." },
              { type:"event",    icon:"⭐", label:"Amazon PPT — 4pm",text:"Seminar Hall A. Formal dress. Mandatory." },
            ].map((n,i) => (
              <div key={i} style={{
                background: n.type==="danger" ? "#FEF2F2" : n.type==="deadline" ? "#FFFBEB" : "#EEF0FF",
                borderRadius:10, padding:"11px 13px", marginBottom:10,
                borderLeft:`3px solid ${n.type==="danger" ? "#E84040" : n.type==="deadline" ? "#D97706" : "#5B4FE9"}`
              }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
                  <span style={{ fontSize:13 }}>{n.icon}</span>
                  <span style={{ fontWeight:700, fontSize:12,
                    color: n.type==="danger" ? "#E84040" : n.type==="deadline" ? "#D97706" : "#5B4FE9" }}>{n.label}</span>
                </div>
                <p style={{ margin:0, fontSize:12, color:"#4A4870", lineHeight:1.5 }}>{n.text}</p>
              </div>
            ))}
          </div>

          {/* Deadlines */}
          <div style={{ background:"white", borderRadius:14, border:"1px solid #E0DEF4", padding:"18px", marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, color:"#9492A8", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:14 }}>Upcoming deadlines</div>
            {DEADLINES.slice(0,3).map((d,i)=>(
              <div key={i} style={{ display:"flex", gap:10, padding:"8px 0", borderBottom: i<2 ? "1px solid #F0EFF8":"none" }}>
                <div style={{ width:8, height:8, borderRadius:"50%", marginTop:5, flexShrink:0,
                  background: d.priority==="high" ? "#E84040" : d.priority==="medium" ? "#D97706" : "#9492A8" }} />
                <div>
                  <div style={{ fontSize:13, fontWeight:600 }}>{d.task}</div>
                  <div style={{ fontSize:11, color:"#9492A8", marginTop:2 }}>{d.due}</div>
                </div>
              </div>
            ))}
            <button onClick={()=>setPage("deadlines")} style={{ marginTop:10, background:"none", border:"none", color:"#5B4FE9", fontSize:12, cursor:"pointer", fontWeight:600, padding:0 }}>View all →</button>
          </div>

          {/* CampusBot CTA */}
          <div style={{ background:"#12112A", borderRadius:14, padding:"18px", color:"white" }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:6 }}>⚡ Ask CampusBot</div>
            <div style={{ fontSize:12, color:"#7B79A0", marginBottom:14, lineHeight:1.5 }}>
              "What's due today?" · "Can I skip OS?" · "What's my attendance?"
            </div>
            <button onClick={()=>setPage("chat")} style={{ width:"100%", padding:"10px", background:"#5B4FE9", border:"none", borderRadius:8, color:"white", fontSize:13, cursor:"pointer", fontWeight:600 }}>
              Open chat →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Schedule() {
  const today = "Mon";
  return (
    <div>
      <h1 style={{ margin:"0 0 4px", fontSize:24, fontWeight:700, letterSpacing:"-0.5px" }}>My Schedule</h1>
      <p style={{ margin:"0 0 22px", color:"#6B6990", fontSize:13 }}>Week of June 16, 2025 · Monday highlighted</p>

      <div style={{ background:"white", borderRadius:14, border:"1px solid #E0DEF4", overflow:"hidden" }}>
        {/* Day headers */}
        <div style={{ display:"grid", gridTemplateColumns:"64px repeat(5,1fr)", borderBottom:"1px solid #F0EFF8" }}>
          <div style={{ background:"#FAFAF9", padding:"10px 8px" }} />
          {DAYS.map(d => (
            <div key={d} style={{
              padding:"12px 8px", textAlign:"center", borderLeft:"1px solid #F0EFF8",
              background: d===today ? "#EEF0FF" : "#FAFAF9"
            }}>
              <div style={{ fontSize:13, fontWeight:700, color: d===today ? "#5B4FE9" : "#6B6990" }}>{d}</div>
              {d===today && <div style={{ width:5, height:5, background:"#5B4FE9", borderRadius:"50%", margin:"4px auto 0" }} />}
            </div>
          ))}
        </div>
        {/* Time slots */}
        {SLOTS.map(slot => (
          <div key={slot} style={{ display:"grid", gridTemplateColumns:"64px repeat(5,1fr)", borderBottom:"1px solid #F0EFF8", minHeight:64 }}>
            <div style={{ padding:"10px 8px", fontSize:11, color:"#9492A8", fontWeight:600, borderRight:"1px solid #F0EFF8", display:"flex", alignItems:"flex-start", paddingTop:12 }}>{slot}</div>
            {DAYS.map(d => {
              const cls = TIMETABLE.find(t=>t.day===d && t.slot===slot);
              return (
                <div key={d} style={{ borderLeft:"1px solid #F0EFF8", padding:5, background: d===today ? "rgba(91,79,233,0.02)" : "transparent" }}>
                  {cls && (
                    <div style={{
                      background: cls.color+"15", border:`1.5px solid ${cls.color}30`,
                      borderRadius:8, padding:"6px 8px", height:"calc(100% - 2px)", boxSizing:"border-box",
                      borderLeft:`3px solid ${cls.color}`
                    }}>
                      <div style={{ fontWeight:700, fontSize:12, color:cls.color }}>{cls.subject}</div>
                      <div style={{ fontSize:10, color:"#9492A8", marginTop:2 }}>{cls.room}</div>
                      <div style={{ fontSize:9, color:"#9492A8", marginTop:1, textTransform:"uppercase", letterSpacing:"0.05em" }}>{cls.type}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display:"flex", gap:14, marginTop:14, flexWrap:"wrap" }}>
        {[{ label:"Lecture", color:"#5B4FE9" },{ label:"Lab", color:"#00A67D" },{ label:"Activity", color:"#059669" }].map(l => (
          <div key={l.label} style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:"#6B6990" }}>
            <div style={{ width:10, height:10, background:l.color, borderRadius:2 }} />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function Chat() {
  const [messages, setMessages] = useState([
    { role:"assistant", content:"Hi Priya! I'm CampusBot 👋\n\nI have full context of your schedule, notices, deadlines, and attendance. Ask me anything!" }
  ]);
  const [input, setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages]);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput("");
    const updated = [...messages, { role:"user", content:msg }];
    setMessages(updated);
    setLoading(true);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-6", max_tokens:350,
          system: CAMPUS_CONTEXT,
          messages: updated.slice(-12).map(m=>({ role:m.role, content:m.content }))
        })
      });
      const d = await r.json();
      setMessages([...updated, { role:"assistant", content:d.content[0].text }]);
    } catch {
      setMessages([...updated, { role:"assistant", content:"Sorry, couldn't connect right now. Try again!" }]);
    }
    setLoading(false);
  };

  const QUICK = ["What's due today?","Can I skip OS today?","When is Amazon PPT?","My attendance status","What do I study tonight?","Summary of today"];

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"calc(100vh - 56px)" }}>
      <div style={{ marginBottom:16 }}>
        <h1 style={{ margin:"0 0 4px", fontSize:24, fontWeight:700, letterSpacing:"-0.5px" }}>CampusBot</h1>
        <p style={{ margin:0, color:"#6B6990", fontSize:13 }}>AI assistant with full campus context · Schedule · Deadlines · Attendance · Notices</p>
      </div>

      <div style={{ flex:1, background:"white", borderRadius:14, border:"1px solid #E0DEF4", display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Quick prompts */}
        <div style={{ padding:"12px 16px", borderBottom:"1px solid #F0EFF8", display:"flex", gap:7, flexWrap:"wrap" }}>
          {QUICK.map(q => (
            <button key={q} onClick={() => send(q)} style={{
              padding:"5px 11px", background:"#EEF0FF", border:"none", borderRadius:20,
              fontSize:12, color:"#5B4FE9", cursor:"pointer", fontWeight:500, whiteSpace:"nowrap"
            }}>{q}</button>
          ))}
        </div>

        {/* Messages */}
        <div style={{ flex:1, overflowY:"auto", padding:"20px 20px 8px" }}>
          {messages.map((m,i) => (
            <div key={i} style={{ display:"flex", justifyContent: m.role==="user" ? "flex-end" : "flex-start", marginBottom:14 }}>
              {m.role==="assistant" && (
                <div style={{ width:30, height:30, background:"linear-gradient(135deg,#5B4FE9,#8B7FFF)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, marginRight:9, flexShrink:0, alignSelf:"flex-end" }}>⚡</div>
              )}
              <div style={{
                maxWidth:"72%", padding:"11px 15px", fontSize:14, lineHeight:1.65, whiteSpace:"pre-wrap",
                borderRadius: m.role==="user" ? "14px 14px 3px 14px" : "14px 14px 14px 3px",
                background: m.role==="user" ? "linear-gradient(135deg,#5B4FE9,#7B6FFF)" : "#F6F5FA",
                color: m.role==="user" ? "white" : "#1A1840",
              }}>{m.content}</div>
            </div>
          ))}
          {loading && (
            <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:14 }}>
              <div style={{ width:30, height:30, background:"linear-gradient(135deg,#5B4FE9,#8B7FFF)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>⚡</div>
              <div style={{ background:"#F6F5FA", padding:"11px 15px", borderRadius:"14px 14px 14px 3px" }}>
                <div style={{ display:"flex", gap:4, alignItems:"center" }}>
                  {[0,1,2].map(i => <div key={i} style={{ width:6, height:6, background:"#9492A8", borderRadius:"50%", animation:`bounce 1s ${i*0.2}s infinite` }} />)}
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div style={{ padding:"14px 16px", borderTop:"1px solid #F0EFF8", display:"flex", gap:10 }}>
          <input value={input} onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>e.key==="Enter" && send()}
            placeholder="Ask anything about your campus, schedule, or deadlines..."
            style={{ flex:1, padding:"10px 14px", border:"1px solid #E0DEF4", borderRadius:9, fontSize:14, outline:"none", background:"#FAFAF9", color:"#1A1840" }}
          />
          <button onClick={()=>send()} disabled={loading || !input.trim()} style={{
            padding:"10px 18px", background: loading||!input.trim() ? "#E0DEF4" : "linear-gradient(135deg,#5B4FE9,#7B6FFF)",
            color: loading||!input.trim() ? "#9492A8" : "white", border:"none",
            borderRadius:9, fontSize:13, cursor: loading||!input.trim() ? "default" : "pointer", fontWeight:700
          }}>Send</button>
        </div>
      </div>
    </div>
  );
}

function Notices() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = NOTICES.filter(n => {
    const matchSource = filter==="all" || n.source===filter;
    const matchSearch = !search || n.text.toLowerCase().includes(search.toLowerCase()) || n.channel.toLowerCase().includes(search.toLowerCase());
    return matchSource && matchSearch;
  });

  return (
    <div>
      <h1 style={{ margin:"0 0 4px", fontSize:24, fontWeight:700, letterSpacing:"-0.5px" }}>Notices</h1>
      <p style={{ margin:"0 0 20px", color:"#6B6990", fontSize:13 }}>All updates from WhatsApp groups, email, and notice boards in one place</p>

      {/* Search + Filter */}
      <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap" }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search notices..."
          style={{ flex:"1 1 200px", padding:"8px 14px", border:"1px solid #E0DEF4", borderRadius:8, fontSize:13, outline:"none", background:"white", color:"#1A1840" }}
        />
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {["all","whatsapp","email","hostel","notice_board"].map(f => (
            <button key={f} onClick={()=>setFilter(f)} style={{
              padding:"7px 13px", border:"1px solid", borderRadius:20, fontSize:12, cursor:"pointer", fontWeight:500,
              borderColor: filter===f ? "#5B4FE9" : "#E0DEF4",
              background: filter===f ? "#EEF0FF" : "white",
              color: filter===f ? "#5B4FE9" : "#6B6990"
            }}>{f==="all" ? "All" : SOURCE_META[f]?.label}</button>
          ))}
        </div>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {filtered.map((n,i) => {
          const src = SOURCE_META[n.source];
          return (
            <div key={i} style={{ background:"white", borderRadius:12, padding:"16px 20px", border:"1px solid #E0DEF4", display:"flex", gap:14 }}>
              <div style={{ width:10, height:10, borderRadius:"50%", background:src.color, marginTop:5, flexShrink:0 }} />
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7, flexWrap:"wrap" }}>
                  <span style={{ fontSize:12, fontWeight:700, color:src.color }}>{src.label}</span>
                  <span style={{ fontSize:12, color:"#9492A8" }}>· {n.channel}</span>
                  <span style={{ fontSize:12, color:"#9492A8" }}>· {n.time}</span>
                  {n.urgent && <span style={{ fontSize:10, background:"#FEF2F2", color:"#E84040", padding:"2px 7px", borderRadius:4, fontWeight:700 }}>URGENT</span>}
                </div>
                <p style={{ margin:"0 0 8px", fontSize:14, lineHeight:1.6, color:"#1A1840" }}>{n.text}</p>
                <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                  {n.tags.map(tag => (
                    <span key={tag} style={{ fontSize:11, background:"#F6F5FA", color:"#6B6990", padding:"2px 8px", borderRadius:20, border:"1px solid #E0DEF4" }}>#{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length===0 && (
          <div style={{ textAlign:"center", padding:"40px 20px", color:"#9492A8", fontSize:14 }}>No notices match your search.</div>
        )}
      </div>
    </div>
  );
}

function Deadlines() {
  return (
    <div>
      <h1 style={{ margin:"0 0 4px", fontSize:24, fontWeight:700, letterSpacing:"-0.5px" }}>Deadlines</h1>
      <p style={{ margin:"0 0 22px", color:"#6B6990", fontSize:13 }}>All upcoming assignments, exams, and project submissions</p>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {DEADLINES.map((d,i) => (
          <div key={i} style={{
            background:"white", borderRadius:12, padding:"16px 20px", border:"1px solid #E0DEF4",
            display:"flex", alignItems:"center", gap:16,
            borderLeft:`4px solid ${d.priority==="high" ? "#E84040" : d.priority==="medium" ? "#D97706" : "#9492A8"}`
          }}>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{d.task}</div>
              <div style={{ fontSize:13, color:"#9492A8" }}>{d.subject} · Due: {d.due}</div>
            </div>
            <span style={{ fontSize:11, padding:"4px 10px", borderRadius:20, fontWeight:700, flexShrink:0,
              background: d.priority==="high" ? "#FEF2F2" : d.priority==="medium" ? "#FFFBEB" : "#F6F5FA",
              color: d.priority==="high" ? "#E84040" : d.priority==="medium" ? "#D97706" : "#9492A8"
            }}>{d.priority.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Attendance() {
  const overall = Math.round(ATTENDANCE.reduce((s,a)=>s+a.percent,0)/ATTENDANCE.length);
  return (
    <div>
      <h1 style={{ margin:"0 0 4px", fontSize:24, fontWeight:700, letterSpacing:"-0.5px" }}>Attendance</h1>
      <p style={{ margin:"0 0 6px", color:"#6B6990", fontSize:13 }}>Minimum 75% required to be eligible for examinations</p>

      <div style={{ display:"inline-flex", alignItems:"center", gap:8, background: overall>=80 ? "#F0FDF4" : overall>=75 ? "#FFFBEB" : "#FEF2F2",
        border:`1px solid ${overall>=80 ? "#00A67D" : overall>=75 ? "#D97706" : "#E84040"}20`,
        borderRadius:8, padding:"6px 12px", marginBottom:22, fontSize:13 }}>
        <span style={{ fontWeight:700, fontSize:20, color: overall>=80 ? "#00A67D" : overall>=75 ? "#D97706" : "#E84040" }}>{overall}%</span>
        <span style={{ color:"#6B6990" }}>overall attendance</span>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:14 }}>
        {ATTENDANCE.map((a,i) => (
          <div key={i} style={{ background:"white", borderRadius:14, padding:"20px", border:"1px solid #E0DEF4" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:15 }}>{a.subject}</div>
                <div style={{ fontSize:12, color:"#9492A8", marginTop:2 }}>{a.credits} credits</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:26, fontWeight:700, color: a.percent>=80 ? "#00A67D" : a.percent>=75 ? "#D97706" : "#E84040", lineHeight:1 }}>{a.percent}%</div>
                <div style={{ fontSize:11, color:"#9492A8", marginTop:2 }}>{a.attended}/{a.total}</div>
              </div>
            </div>
            <div style={{ background:"#F0EFF8", borderRadius:20, height:8, overflow:"hidden", marginBottom:10 }}>
              <div style={{ width:`${a.percent}%`, height:"100%", borderRadius:20, transition:"width 1.2s ease",
                background: a.percent>=80 ? "#00A67D" : a.percent>=75 ? "#D97706" : "#E84040"
              }} />
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontSize:12, color:"#9492A8" }}>75% threshold</span>
              <span style={{ fontSize:11, padding:"3px 9px", borderRadius:20, fontWeight:700,
                background: a.safe ? "#F0FDF4" : "#FEF2F2",
                color: a.safe ? "#00A67D" : "#E84040"
              }}>{a.safe ? "✓ Safe" : "⚠ At risk"}</span>
            </div>
            {!a.safe && (
              <div style={{ marginTop:10, padding:"8px 10px", background:"#FEF2F2", borderRadius:8, fontSize:12, color:"#B91C1C", lineHeight:1.5 }}>
                One more absence puts you below 75%. Attend every class this week.
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function CampusFlow() {
  const [page, setPage] = useState("dashboard");
  const urgentCount = NOTICES.filter(n=>n.urgent).length;

  const pages = { dashboard:<Dashboard setPage={setPage}/>, schedule:<Schedule/>, chat:<Chat/>, notices:<Notices/>, deadlines:<Deadlines/>, attendance:<Attendance/> };

  return (
    <div style={{ display:"flex", minHeight:"100vh", fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", background:"#F6F5FA", color:"#1A1840" }}>
      <Sidebar page={page} setPage={setPage} notifCount={urgentCount} />
      <main style={{ flex:1, overflow:"auto", padding:"28px 32px" }}>
        {pages[page]}
      </main>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes bounce { 0%,80%,100%{transform:scale(0.6)}40%{transform:scale(1.0)} }
        * { box-sizing: border-box; }
        input:focus { border-color: #5B4FE9 !important; box-shadow: 0 0 0 3px rgba(91,79,233,0.12) !important; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #E0DEF4; border-radius: 4px; }
        button { font-family: inherit; }
      `}</style>
    </div>
  );
}
