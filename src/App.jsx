// App.jsx
import "./App.css";
import brainImage from "./assets/brain sides-pana.png";
import { FiMic } from "react-icons/fi";
import { TbBrain } from "react-icons/tb";
import {
  FaRegLightbulb,
  FaRegChartBar,
  FaRegStopCircle,
  FaCheck,
} from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { Typewriter } from "react-simple-typewriter";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Box from "@mui/material/Box";

import question1 from "./assets/question 1.wav";
import question2 from "./assets/question 2.wav";
import question3 from "./assets/question 3.wav";
import question4 from "./assets/question 4.wav";
import question5 from "./assets/question 5.wav";
import question6 from "./assets/question 6.wav";
import question7 from "./assets/question 7.wav";
import question8 from "./assets/question 8.wav";

// فیک Voice Frequency
function VoiceFrequencyFake({ active }) {
  const [bars, setBars] = useState(Array(20).fill(5));

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setBars((prev) => prev.map(() => Math.floor(Math.random() * 40) + 5));
    }, 150);
    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="flex items-center gap-1 w-full h-20 justify-center rounded-md p-2 mt-4">
      {bars.map((height, i) => (
        <div
          key={i}
          className={`w-1 rounded-sm transition-all duration-400 ${
            active ? "bg-emerald-500" : "bg-black/20"
          }`}
          style={{ height: `${active ? height + "px" : "6px"}` }}
        />
      ))}
    </div>
  );
}

// فرمت تایمر
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function HorizontalBar({ label, value }) {
  // value assumed 0-100
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1 text-sm">
        <div className="font-medium">{label}</div>
        <div className="text-sm text-black/60">{value}%</div>
      </div>
      <div className="w-full h-3 bg-black/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-500"
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}

function Dashboard({ analysis, onRestart }) {
  if (!analysis) {
    return (
      <div className="p-6 bg-white rounded-md shadow text-center">
        <div className="text-lg font-semibold">تحلیلی در دسترس نیست</div>
      </div>
    );
  }

  // Analysis may be an array with one object
  const obj = Array.isArray(analysis) ? analysis[0] : analysis;

  const {
    title,
    summary,
    personalityRadar,
    emotionalTrendSummary,
    recommendations,
    dailyHabits,
    stressManagementTips,
  } = obj;

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column: Title & summary */}
        <div className="col-span-1 bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center gap-4">
            <img src={brainImage} className="w-14" alt="logo" />
            <div>
              <h2 className="text-2xl font-black">{title}</h2>
              <p className="text-sm text-black/60 mt-1">خلاصهٔ شخصیتی</p>
            </div>
          </div>

          <p className="mt-4 text-right text-sm text-black/80">{summary}</p>

          <div className="mt-6">
            <button
              className="w-full bg-emerald-500 text-white py-2 rounded-xl"
              onClick={onRestart}
            >
              شروع مجدد تست
            </button>
          </div>
        </div>

        {/* Middle column: Radar / Bars */}
        <div className="col-span-1 md:col-span-1 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-lg font-semibold mb-4">نقشهٔ شخصیتی</h3>
          <div className="space-y-4">
            <HorizontalBar
              label="ثبات هیجانی"
              value={personalityRadar?.emotionalStability ?? 0}
            />
            <HorizontalBar
              label="مدیریت استرس"
              value={personalityRadar?.stressManagement ?? 0}
            />
            <HorizontalBar
              label="اعتماد به نفس اجتماعی"
              value={personalityRadar?.socialConfidence ?? 0}
            />
            <HorizontalBar
              label="انگیزه"
              value={personalityRadar?.motivation ?? 0}
            />
            <HorizontalBar
              label="تاب‌آوری (Resilience)"
              value={personalityRadar?.resilience ?? 0}
            />
          </div>
        </div>

        {/* Right column: Emotional trend summary */}
        <div className="col-span-1 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-lg font-semibold mb-3">📊 خلاصهٔ روند هیجانی</h3>
          <div className="flex items-center gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold">
                {emotionalTrendSummary?.positiveIndicators ?? 0}
              </div>
              <div className="text-sm text-black/60">شاخص‌های مثبت</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-rose-600">
                {emotionalTrendSummary?.stressIndicators ?? 0}
              </div>
              <div className="text-sm text-black/60">شاخص‌های استرس</div>
            </div>
          </div>

          <p className="mt-4 text-right text-sm text-black/80">
            {emotionalTrendSummary?.analysis}
          </p>
        </div>
      </div>

      {/* Recommendations & Habits section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="col-span-2 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-lg font-semibold mb-3">💡 پیشنهادها</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="font-semibold mb-2">🔧 نقاط قابل بهبود</div>
              <ul className="list-disc pr-5 text-sm text-right space-y-2">
                {(recommendations?.areasToImprove ?? []).map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">💪 نقاط قوت برای حفظ</div>
              <ul className="list-disc pr-5 text-sm text-right space-y-2">
                {(recommendations?.strengthsToMaintain ?? []).map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold mb-2">🌅 عادات روزانه پیشنهادی</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(dailyHabits ?? []).map((h, i) => (
                <div
                  key={i}
                  className="p-3 border rounded-md text-right text-sm bg-black/5"
                >
                  {h}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-1 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-lg font-semibold mb-3">🧘 مدیریت استرس</h3>
          <ul className="list-disc pr-5 text-sm text-right space-y-2">
            {(stressManagementTips ?? []).map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Raw JSON and export */}
      <div className="mt-6 bg-white p-4 rounded-2xl shadow">
        <div className="flex justify-between items-center">
          <div className="text-sm text-black/60">خروجی خام (JSON)</div>
          <button
            onClick={() => {
              const blob = new Blob([JSON.stringify(obj, null, 2)], {
                type: "application/json",
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "analysis.json";
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="bg-emerald-500 text-white px-3 py-1 rounded"
          >
            دانلود JSON
          </button>
        </div>
        <pre className="mt-3 max-h-60 overflow-auto text-right text-xs p-2 bg-black/5 rounded">
{JSON.stringify(obj, null, 2)}
        </pre>
      </div>
    </div>
  );
}

function App() {
  const [questions, setQuestions] = useState([
    {
      text: "یک موقعیتی را تعریف کن که در آن در یک موضوع مهم شکست خوردی. آن لحظه چه احساسی داشتی و بعد از آن چه واکنشی نشان دادی؟",
      audio: question1,
      answer: "",
    },
    {
      text: "وقتی قبل از یک اتفاق مهم (مثل امتحان یا ارائه) دچار استرس می‌شوی، معمولاً چه افکاری به ذهنت می‌آید و چگونه با آن استرس برخورد می‌کنی؟",
      audio: question2,
      answer: "",
    },
    {
      text: "در موقعیت‌های اجتماعی خودت را چگونه توصیف می‌کنی؟ آیا با اعتماد به نفس نظرت را بیان می‌کنی؟ چرا؟",
      audio: question3,
      answer: "",
    },
    {
      text: "وقتی مسیر رسیدن به هدفت سخت می‌شود، چه چیزی باعث می‌شود ادامه بدهی یا برعکس، دست بکشی؟",
      audio: question4,
      answer: "",
    },
    {
      text: "وقتی باید یک تصمیم مهم بگیری، معمولاً چگونه تصمیم می‌گیری؟ بیشتر بر اساس منطق؟ احساس؟ یا نظر دیگران؟ توضیح بده چرا.",
      audio: question5,
      answer: "",
    },
    {
      text: "وقتی چند مسئولیت هم‌زمان داری و زمان کم است، معمولاً چه رفتاری از خودت نشان می‌دهی؟",
      audio: question6,
      answer: "",
    },
    {
      text: "وقتی کسی از تو انتقاد می‌کند، اولین واکنش درونی و بیرونی‌ات چیست؟ معمولاً چه احساسی داری و چه کاری انجام می‌دهی؟",
      audio: question7,
      answer: "",
    },
    {
      text: "خودت را پنج سال آینده چگونه می‌بینی و دوست داری چه ویژگی‌هایی در شخصیتت قوی‌تر شود؟",
      audio: question8,
      answer: "",
    },
  ]);

  const steps = ["هیجانی و رفتاری", "خودشناسی و انگیزه", "تصمیم‌گیری و عملکرد"];
  const [page, setPage] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isReading, setIsReading] = useState(false);
  const [toggleMic, setToggleMic] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [recordEnded, setRecordEnded] = useState(false);
  // transcript renamed to _transcript so ESLint no-unused-vars won't complain
  const [_transcript, set_transcript] = useState(""); // متن تبدیل شده از صدا (در صورت نیاز برای بعد)

  // Refs
  const recognitionRef = useRef(null);
  const currentQuestionRef = useRef(currentQuestion);
  const isManualStopRef = useRef(false);
  const audioRef = useRef(null); // مدیریت Audio instance

  // New states for analysis
  const [analysisData, setAnalysisData] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState(null);

  // update ref when currentQuestion changes
  useEffect(() => {
    currentQuestionRef.current = currentQuestion;
  }, [currentQuestion]);

  // SpeechRecognition compatibility
  const SpeechRecognition =
    typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  // ایجاد recognition و event handlerها یک‌بار در mount
  useEffect(() => {
    if (!SpeechRecognition) {
      console.warn("SpeechRecognition is not supported in this browser.");
      return;
    }

    const recog = new SpeechRecognition();
    recog.lang = "fa-IR";
    recog.interimResults = true;
    recog.continuous = true;

    recog.onresult = (event) => {
      let fullTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        fullTranscript += event.results[i][0].transcript;
      }
      // ذخیره در state (نام با _ شروع شده تا ESLint اعتراض نکنه)
      set_transcript(fullTranscript);

      const idx = currentQuestionRef.current;
      setQuestions((prev) => {
        const copy = prev.map((q) => ({ ...q }));
        if (idx >= 0 && idx < copy.length) {
          copy[idx].answer = fullTranscript;
        }
        return copy;
      });
    };

    recog.onend = () => {
      // وقتی ضبط به هر دلیلی قطع شد:
      setToggleMic(false);
      if (!isManualStopRef.current) {
        // قطع خودکار (مثلاً سکوت) => نمایش اتمام ضبط
        setRecordEnded(true);
      }
      isManualStopRef.current = false;
    };

    recog.onerror = (e) => {
      console.error("SpeechRecognition error:", e);
      setToggleMic(false);
      setRecordEnded(true);
    };

    recognitionRef.current = recog;

    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    };
    // فقط یکبار اجرا می‌شه
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // تایمر ثانیه‌ها وقتی mic روشنه
  useEffect(() => {
    let timer;
    if (toggleMic) {
      timer = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    } else {
      setSeconds(0);
    }
    return () => clearInterval(timer);
  }, [toggleMic]);

  // پخش فایل صوتی سوال وقتی صفحه سوال باز میشه
  useEffect(() => {
    if (page !== 1 || currentQuestion >= questions.length) return;

    // اگر قبلاً صوتی وجود داشت، قطع و پاکش کن
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {
        // ignore
      }
      audioRef.current.src = "";
      audioRef.current = null;
    }

    const audio = new Audio(questions[currentQuestion].audio);
    audioRef.current = audio;

    const handlePlay = () => {
      setIsReading(true);
    };

    const handleEnd = () => {
      setIsReading(false);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("ended", handleEnd);

    // تلاش برای پخش؛ خطاها رو صامت می‌گیریم
    audio.play().catch(() => {});

    return () => {
      try {
        audio.pause();
      } catch {
        // ignore
      }
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("ended", handleEnd);
    };
    // فقط زمانی که صفحه یا سوال تغییر کند اجرا شود (مهم: از questions در deps استفاده نشده)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, currentQuestion]);

  // شروع ضبط — حذف await چون start() Promise نیست
  const startRecognition = () => {
    if (!recognitionRef.current) {
      console.warn("SpeechRecognition unavailable.");
      return;
    }
    try {
      isManualStopRef.current = false;
      set_transcript("");
      setRecordEnded(false);

      // اگر سوال در حال پخشه، قطعش کن تا تداخل نشه
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {
          // ignore
        }
      }

      recognitionRef.current.start();
      setToggleMic(true);
    } catch (err) {
      console.error("Failed to start recognition:", err);
    }
  };

  // توقف ضبط (دکمه اتمام)
  const stopRecognition = () => {
    if (!recognitionRef.current) return;
    try {
      isManualStopRef.current = true; // توقف توسط کاربر
      recognitionRef.current.stop();
      setToggleMic(false);
      setRecordEnded(true);
    } catch (err) {
      console.error("Failed to stop recognition:", err);
      setToggleMic(false);
      setRecordEnded(true);
    }
  };

  // رفتن به سوال بعدی
  const nextQuestion = () => {
    // قبل از رفتن به سوال بعدی مطمئن شو audio فعلی قطع شده
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {
        // ignore
      }
      audioRef.current.src = "";
      audioRef.current = null;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSeconds(0);
      setRecordEnded(false);
      setToggleMic(false);
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    } else {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setToggleMic(false);
      setRecordEnded(false);
      setPage(2); // صفحه پایان
    }
  };

  // اگر کاربر صفحهٔ پایان رو باز کرد یا از اپ خارج شد، مطمئن می‌شیم میکروفون و audio قطع بشه
  useEffect(() => {
    if (page === 2) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }

      async function fetchData() {
        setAnalysisLoading(true);
        setAnalysisError(null);
        try {
          const response = await fetch("http://localhost:3500/chatbot", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              answers: questions.map((q) => q.answer), // فقط پاسخ‌ها
            }),
          });

          if (!response.ok) {
            const errorText = await response.text();
            setAnalysisError(errorText || "خطای سرور");
            setAnalysisLoading(false);
            return;
          }

          const data = await response.json();
          // data is expected to be the parsed JSON (array or object)
          setAnalysisData(data);
          setAnalysisLoading(false);
        } catch (err) {
          console.error("Fetch error:", err);
          setAnalysisError(err.message || "خطای شبکه");
          setAnalysisLoading(false);
        }
      }
      fetchData();

      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {
          // ignore
        }
        audioRef.current.src = "";
        audioRef.current = null;
      }
      setToggleMic(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  // cleanup کلی on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {
          // ignore
        }
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div
      className="rounded-2xl bg-white shadow-[0_0_20px_20px_rgba(0,0,0,0.04)] p-9 flex items-center justify-center flex-col w-122"
      id="container"
    >
      {/* صفحه خوش آمد */}
      {page === 0 && (
        <div className="flex justify-center flex-col items-center">
          <img src={brainImage} className="w-70" alt="" />
          <h1 className="text-2xl font-black mt-10">
            به مایند اسکوپ خوش آمدید
          </h1>
          <p className="max-w-100 text-center my-4 text-black/80">
            MindScope یک سامانه AI است که با تحلیل صوتی پاسخ‌های کاربران، شخصیت
            آن‌ها را شناسایی و پیشنهادات شخصی‌سازی شده برای رشد روانشناختی ارائه
            می‌دهد
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-start w-50 bg-black/3 p-4 rounded-lg gap-2">
              <FiMic className="text-emerald-600" /> پاسخ صوتی
            </div>
            <div className="flex items-center justify-start w-50 bg-black/3 p-4 rounded-lg gap-2">
              <TbBrain className="text-emerald-600" /> تحلیل شخصیت
            </div>
            <div className="flex items-center justify-start w-50 bg-black/3 p-4 rounded-lg gap-2">
              <FaRegChartBar className="text-emerald-600" /> نمودار نتایج
            </div>
            <div className="flex items-center justify-start w-50 bg-black/3 p-4 rounded-lg gap-2">
              <FaRegLightbulb className="text-emerald-600" /> پیشنهاد شخصی
            </div>
          </div>

          <button
            className="w-104 h-13 flex justify-center items-center bg-emerald-500 text-white rounded-xl mt-7 text-md"
            onClick={() => setPage(1)}
          >
            شروع تست
          </button>
        </div>
      )}

      {/* صفحه سوال */}
      {page === 1 && currentQuestion < questions.length && (
        <div className="w-full h-110 flex flex-col justify-between">
          {/* Stepper */}
          <div>
            <Box sx={{ width: "100%", direction: "ltr" }}>
              <Stepper
                activeStep={Math.floor(currentQuestion / 3)}
                alternativeLabel
              >
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>

            {/* Typewriter */}
            <p className="text-right w-full mt-10 text-xl">
              <Typewriter
                key={currentQuestion} // اضافه کردن key باعث ریست شدن Typewriter می‌شود
                words={[questions[currentQuestion].text]}
                cursor
                cursorStyle="|"
                typeSpeed={80}
              />
            </p>

            {/* درحال خواندن */}
            {isReading && (
              <div className="text-sm py-1 px-4 rounded-full w-fit bg-black/5 mt-3 animate-pulse">
                درحال خواندن
              </div>
            )}
          </div>

          {/* Voice Frequency و دکمه‌ها */}
          <div className="mt-4 flex flex-col items-center">
            <VoiceFrequencyFake active={toggleMic && !recordEnded} />
            {toggleMic && !recordEnded && (
              <p className="mt-2 text-xl">{formatTime(seconds)}</p>
            )}

            {/* دکمه ضبط */}
            {!toggleMic && !recordEnded ? (
              <button
                className={`w-23 h-23 rounded-full mx-auto flex items-center justify-center transition-colors duration-300 ${
                  isReading
                    ? "bg-black/10 text-black/40 shadow-[0_0_30px_10px_rgba(0,0,0,0.10)] cursor-not-allowed"
                    : "bg-emerald-500 text-white shadow-[0_0_30px_10px_rgba(0,188,125,0.40)] cursor-pointer"
                }`}
                onClick={() => {
                  if (!isReading) {
                    startRecognition();
                  }
                }}
                disabled={isReading}
              >
                <FiMic className="text-3xl" />
              </button>
            ) : toggleMic && !recordEnded ? (
              <button
                className="bg-red-500 flex items-center justify-center gap-2 w-60 text-white h-10 rounded-full"
                onClick={() => {
                  stopRecognition();
                }}
              >
                <FaRegStopCircle /> اتمام ضبط
              </button>
            ) : recordEnded ? (
              <div className="flex flex-col items-center">
                <p className="max-w-96 text-sm text-right mt-2 px-4">
                  <strong>پاسخ ذخیره‌شده:</strong>{" "}
                  {questions[currentQuestion].answer ||
                    "هیچ متنی ثبت نشده است."}
                </p>
                <button
                  className="bg-emerald-500 flex items-center justify-center gap-2 w-60 text-white h-10 rounded-full mt-2"
                  onClick={nextQuestion}
                >
                  <FaCheck /> سوال بعدی
                </button>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* صفحه پایان -> DASHBOARD */}
      {page === 2 && (
        <div className="w-400">
          {analysisLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="text-xl font-semibold mb-2">در حال تحلیل...</div>
              <div className="text-sm text-black/60">
                لطفاً صبر کنید، تحلیل شخصیت شما در حال آماده‌سازی است.
              </div>
            </div>
          ) : analysisError ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="text-xl font-semibold text-rose-600 mb-2">
                خطا در دریافت تحلیل
              </div>
              <div className="text-sm text-black/60 mb-4">{analysisError}</div>
              <button
                className="bg-emerald-500 text-white px-4 py-2 rounded"
                onClick={() => {
                  // retry
                  setPage(2);
                }}
              >
                تلاش مجدد
              </button>
            </div>
          ) : analysisData ? (
            <Dashboard
              analysis={analysisData}
              onRestart={() => {
                // reset and go to start
                setQuestions((prev) => prev.map((q) => ({ ...q, answer: "" })));
                setAnalysisData(null);
                setPage(0);
                setCurrentQuestion(0);
              }}
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="text-lg font-medium mb-2">
                هیچ تحلیلی یافت نشد.
              </div>
              <div className="text-sm text-black/60">
                لطفاً دوباره امتحان کنید یا اتصال سرور را بررسی کنید.
              </div>
              <div className="mt-4">
                <button
                  className="bg-emerald-500 text-white px-4 py-2 rounded"
                  onClick={() => {
                    setPage(0);
                  }}
                >
                  بازگشت به شروع
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;