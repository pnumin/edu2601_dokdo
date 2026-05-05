import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { 
  Map, 
  BookOpen, 
  HeartHandshake, 
  MapPin, 
  EyeOff, 
  Eye, 
  Fish, 
  Droplets, 
  GraduationCap, 
  ScrollText, 
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Trophy,
  ArrowRight,
  XCircle,
  Sparkles,
  Loader2,
  PenTool
} from 'lucide-react';

// --- Components ---

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const SectionHeading = ({ icon: Icon, title, subtitle }: { icon: any, title: string, subtitle: string }) => (
  <div className="text-center mb-12">
    <motion.div 
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 text-blue-600 mb-6"
    >
      <Icon size={40} />
    </motion.div>
    <h2 className="font-jua text-4xl md:text-5xl mb-4 text-slate-800">{title}</h2>
    <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">{subtitle}</p>
  </div>
);

// --- Sections ---

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-blue-500 rounded-b-[4rem] to-cyan-400 p-6 shadow-xl">
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-white/20 text-white font-bold text-sm mb-6 backdrop-blur-md">
            중학생을 위한 완벽 가이드
          </span>
          <h1 className="font-jua text-5xl md:text-7xl lg:text-8xl text-white mb-6 drop-shadow-lg">
            독도, 팩트로<br/>지키는 시간 ⏱️
          </h1>
          <p className="text-xl md:text-2xl text-blue-50 font-medium mb-10 max-w-2xl mx-auto">
            "독도는 우리 땅!" 이라고 화만 내면 해결될까?<br/>
            노노! ☝️ 진짜 멋있는 건 <strong>'팩트'와 '논리'</strong>로 무장하는 거야.<br/>
            지리, 역사, 그리고 평화로운 해결법까지 싹 다 알려줄게!
          </p>
          
          <motion.a 
            href="#geography"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-blue-50 transition-colors"
          >
            팩트체크 시작하기 <ChevronDown />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function GeoSection() {
  const values = [
    { icon: Droplets, title: "황금어장 & 불타는 얼음", desc: "한류와 난류가 만나 물고기가 아주 많아! 게다가 미래 에너지인 '가스 하이드레이트'가 6억 톤이나 묻혀있다구.", color: "bg-blue-50 text-blue-600" },
    { icon: MapPin, title: "군사/해상교통의 요충지", desc: "한국, 일본, 러시아 한가운데 있어서 바다를 지키고 배들이 지나다니는 아주 중요한 길목이야.", color: "bg-indigo-50 text-indigo-600" },
    { icon: GraduationCap, title: "살아있는 자연 실험실", desc: "제주도, 울릉도보다 훨씬 옛날(약 460만년 전)에 화산 폭발로 생겨서 지질학적으로 엄청난 가치가 있어.", color: "bg-teal-50 text-teal-600" }
  ];

  return (
    <section id="geography" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionHeading 
        icon={Map} 
        title="1. 어디에 있고, 왜 중요할까?" 
        subtitle="거리부터 자원까지, 독도가 가진 진짜 가치를 알아보자."
      />

      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <FadeIn>
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
            <h3 className="font-jua text-2xl mb-6 text-slate-800">👀 눈에 보이는 팩트! (가시성)</h3>
            
            <div className="space-y-6">
              <div className="relative">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-blue-600 flex items-center gap-2"><MapPin size={18}/> 울릉도</span>
                  <span className="font-bold text-slate-700">87.4km</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-2"><Eye size={18}/> 맑은 날 보임!</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: "35%" }} className="h-full bg-blue-500 rounded-full"></motion.div>
                </div>
              </div>

              <div className="relative">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-red-500 flex items-center gap-2"><MapPin size={18}/> 일본 오키섬</span>
                  <span className="font-bold text-slate-700">157.5km</span>
                  <span className="font-bold text-red-600 flex items-center gap-2"><EyeOff size={18}/> 육안 관측 불가!</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} className="h-full bg-slate-400 rounded-full"></motion.div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-xl text-blue-800 text-sm font-medium border border-blue-100">
              💡 <strong>결론:</strong> 옛날 사람들은 눈에 보이는 섬을 자기들 생활권으로 생각했어. 울릉도에서 독도가 보인다는 건, 아주 오래전부터 독도가 우리 땅이었다는 강력한 증거야!
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="space-y-6">
            <h3 className="font-jua text-3xl text-slate-800 mb-6">💎 독도의 3가지 슈퍼파워</h3>
            {values.map((v, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="flex gap-4 items-start p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100"
              >
                <div className={`p-4 rounded-xl ${v.color}`}>
                  <v.icon size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{v.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function HistorySection() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const historyData = [
    {
      id: 1,
      year: "1454년",
      title: "세종실록지리지",
      content: "'우산(독도)과 무릉(울릉도) 두 섬이 울진현의 정동쪽 바다에 있다. 맑으면 바라볼 수 있다.' 라고 명확하게 기록되어 있어.",
      isKorean: true
    },
    {
      id: 2,
      year: "1667년",
      title: "은주시청합기 (일본 문서)",
      content: "일본 관리의 보고서인데, '일본의 서북쪽 경계는 오키섬이다'라고 적혀있어. 즉, 독도는 자기네 땅이 아니라고 선을 그은 셈이지!",
      isKorean: false
    },
    {
      id: 3,
      year: "1877년",
      title: "태정관 지령 (중요! ⭐)",
      content: "일본 최고의 행정기관(내무성)에서 '울릉도와 독도는 일본과 관계가 없음을 명심할 것!' 이라고 공식적으로 문서로 남겼어. 빼박 증거지!",
      isKorean: false,
      highlight: true
    },
    {
      id: 4,
      year: "1900년",
      title: "대한제국 칙령 제41호",
      content: "고종 황제가 울릉도를 '울도군'으로 승격시키고, 군수가 '독도(석도)'를 관리하도록 법적으로 딱! 못을 박았어.",
      isKorean: true
    },
    {
      id: 5,
      year: "1905년",
      title: "일본 시마네현 고시 제40호",
      content: "러일전쟁 중에 일본이 독도를 '주인 없는 땅(무주지)'이라 우기며 자기들 맘대로 편입했어. 이미 1900년에 우리 법규에 있는데 말이야. 그래서 국제법상 완전 무효야!",
      isKorean: false,
      isBad: true
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading 
          icon={ScrollText} 
          title="2. 빼도 박도 못하는 역사적 팩트" 
          subtitle="일본 스스로도 인정한 결정적 증거들을 모아봤어."
        />

        <div className="space-y-6 mt-12">
          {historyData.map((item, index) => (
            <div key={item.id}>
              <FadeIn delay={index * 0.1}>
                <button 
                  onClick={() => setActiveId(activeId === item.id ? null : item.id)}
                  className={`w-full text-left rounded-2xl overflow-hidden transition-all duration-300 ${
                    item.highlight ? 'ring-2 ring-yellow-400 bg-slate-800' : 'bg-slate-800'
                  } hover:bg-slate-700`}
                >
                  <div className="p-6 flex items-center justify-between border-b border-slate-700/50">
                    <div className="flex items-center gap-4">
                      <span className={`font-mono font-bold text-xl ${item.isBad ? 'text-red-400' : 'text-blue-400'}`}>
                        {item.year}
                      </span>
                      <h4 className="font-jua text-2xl flex items-center gap-2">
                        {item.title}
                        {item.isKorean ? '🇰🇷' : '🇯🇵'}
                      </h4>
                    </div>
                    <ChevronDown className={`transition-transform duration-300 ${activeId === item.id ? 'rotate-180' : ''}`} />
                  </div>
                  <AnimatePresence>
                    {activeId === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 bg-slate-800/50 text-slate-300 text-lg leading-relaxed">
                          {item.content}
                          {item.highlight && (
                            <div className="mt-4 p-3 bg-yellow-500/20 rounded-lg text-yellow-300 text-sm font-bold flex items-start gap-2">
                              <AlertTriangle size={20} className="shrink-0" />
                              <p>이 문서는 일본 스스로 독도가 한국 영토임을 인정한 가장 강력한 증거 중 하나야. 꼭 기억해 둬!</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PeaceSection() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <SectionHeading 
        icon={HeartHandshake} 
        title="3. 그럼 우리는 어떻게 해야 할까?" 
        subtitle="어그로에 끌리지 않고, 쿨하고 스마트하게 대처하는 법!"
      />

      <div className="grid md:grid-cols-2 gap-8">
        <FadeIn>
          <div className="bg-red-50 p-8 rounded-3xl border border-red-100 h-full">
            <h3 className="text-xl font-bold text-red-600 flex items-center gap-2 mb-6">
              <XCircle /> 이렇게 하면 하수 (Bad)
            </h3>
            <ul className="space-y-4 text-slate-700">
              <li className="flex gap-3 bg-white p-4 rounded-xl shadow-sm">
                <span className="text-xl">😡</span>
                <p>무조건 일본을 욕하거나 감정적으로 댓글 달며 화내기</p>
              </li>
              <li className="flex gap-3 bg-white p-4 rounded-xl shadow-sm">
                <span className="text-xl">📢</span>
                <p>논리적인 근거 없이 무작정 "우리 땅이야!"라고 만 외치기</p>
              </li>
              <li className="flex gap-3 bg-white p-4 rounded-xl shadow-sm">
                <span className="text-xl">🙅‍♂️</span>
                <p>일본인 전체를 적으로 대하고 대화를 단절하기</p>
              </li>
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 h-full">
            <h3 className="text-xl font-bold text-emerald-600 flex items-center gap-2 mb-6">
              <CheckCircle2 /> 이렇게 하면 고수 (Good)
            </h3>
            <ul className="space-y-4 text-slate-700">
              <li className="flex gap-3 bg-white p-4 rounded-xl shadow-sm">
                <span className="text-xl">📖</span>
                <p>오늘 배운 지리적, 역사적 '팩트'를 정확히 알고 설명할 수 있기</p>
              </li>
              <li className="flex gap-3 bg-white p-4 rounded-xl shadow-sm">
                <span className="text-xl">🗣️</span>
                <p>한일 학생들이 교류하며 동아시아의 평화로운 미래를 위해 대화하기</p>
              </li>
              <li className="flex gap-3 bg-white p-4 rounded-xl shadow-sm">
                <span className="text-xl">🤝</span>
                <p>배타적 민족주의를 넘어서 평화적 갈등 해결 능력 기르기</p>
              </li>
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function QuizSection() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      q: "맑은 날, 육안으로 직접 독도를 볼 수 있는 곳은 어디일까요?",
      options: ["일본 오키섬", "한국 울릉도", "일본 도쿄"],
      answer: 1,
      explanation: "울릉도에서 독도는 87.4km, 오키섬에서는 157.5km 떨어져 있어서 오직 울릉도에서만 보여요!"
    },
    {
      q: "1877년, 일본 스스로 '독도는 일본과 관계가 없다'고 명시한 결정적 문서는?",
      options: ["시마네현 고시 제40호", "조선국 교제시말 내탐서", "태정관 지령"],
      answer: 2,
      explanation: "태정관 지령은 일본 최고 행정기관이 독도가 한국 땅임을 공식적으로 인정한 문서입니다."
    },
    {
      q: "친구들과 독도 이야기를 할 때 가장 멋지고 성숙한 태도는?",
      options: ["흥분해서 싸운다.", "감정을 빼고 역사적 팩트로 평화롭게 토론한다.", "관심을 끈다."],
      answer: 1,
      explanation: "감정적인 대응보다 객관적이고 논리적인 지식으로 팩트를 말하는 것이 가장 스마트한 방법입니다!"
    }
  ];

  const handleAnswer = (index: number) => {
    if (index === questions[step].answer) {
      setScore(s => s + 1);
    }
    
    if (step < questions.length - 1) {
      setStep(s => s + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setStep(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-jua text-4xl mb-12">🎮 독도 지킴이 레벨 테스트!</h2>

        <div className="bg-white text-slate-800 rounded-3xl p-8 shadow-2xl">
          {!showResult ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-sm font-bold text-indigo-500 mb-4">Question {step + 1} of {questions.length}</div>
                <h3 className="text-2xl font-bold mb-8">{questions[step].q}</h3>
                
                <div className="space-y-3">
                  {questions[step].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      className="w-full text-left p-4 rounded-xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 transition-colors font-medium text-lg flex items-center justify-between group"
                    >
                      {opt}
                      <ArrowRight className="opacity-0 group-hover:opacity-100 text-indigo-500 transition-opacity" size={20}/>
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy size={48} className="text-indigo-600" />
              </div>
              <h3 className="font-jua text-3xl mb-4">당신의 점수는 {score}/{questions.length}점!</h3>
              <p className="text-lg text-slate-600 mb-8">
                {score === 3 ? "🎉 완벽해요! 당신은 팩트로 무장한 진정한 스마트 독도 지킴이!" : 
                 score === 2 ? "👍 훌륭해요! 조금만 더 역사적 사실을 복습해볼까요?" : 
                 "💪 괜찮아요! 위로 올라가서 다시 한번 읽어보면 금방 마스터할 수 있어요!"}
              </p>
              <button 
                onClick={restartQuiz}
                className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors"
              >
                다시 도전하기
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

function ReflectionSection() {
  const [keyword, setKeyword] = useState('');
  const [reflection, setReflection] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!keyword.trim()) return;
    setIsLoading(true);
    setReflection('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `중학생이 독도에 대한 수업을 듣고 앞으로 우리의 역할을 다짐하며 적은 짧은 소감문을 하나 작성해줘. 다음 단어를 반드시 포함해야 해: "${keyword}". 3~4문장으로 작성하고, 인스타 공스타그램이나 블로그에 올릴 법한 친근하고 당찬 10대 말투(~했어, ~할거야 느낌)로 적어줘. 이모지도 적절하게 들어가면 좋아.`
      });
      setReflection(response.text || "결과를 가져오지 못했어요.");
    } catch (error) {
      console.error(error);
      setReflection("앗, 생각 정리 중에 오류가 발생했어. 다시 시도해 줄래?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-teal-50">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading 
          icon={Sparkles} 
          title="4. 나만의 독도 다짐 만들기 ✨" 
          subtitle="오늘 배운 내용을 바탕으로 키워드를 하나 던져봐! AI가 멋진 소감문을 작성해줄게."
        />
        
        <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl mt-8 border border-teal-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10 flex flex-col md:flex-row gap-4 mb-8 max-w-2xl mx-auto">
            <input 
              type="text" 
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="키워드 입력 (예: 팩트체크, 평화, 친구)"
              className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-lg focus:ring-4 focus:ring-teal-200 focus:border-teal-400 outline-none transition-all placeholder:text-slate-400 font-medium z-10"
              disabled={isLoading}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading || !keyword.trim()}
              className="bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 disabled:text-slate-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-teal-600/20 active:scale-95 z-10"
            >
              {isLoading ? <Loader2 className="animate-spin" size={24} /> : <PenTool size={24} />}
              생성하기
            </button>
          </div>

          <AnimatePresence>
            {reflection && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="max-w-3xl mx-auto p-8 bg-gradient-to-br from-indigo-50 to-teal-50 border border-teal-100 rounded-3xl text-left shadow-inner relative mt-8 z-10"
              >
                <div className="absolute -top-5 -left-2 bg-yellow-300 p-3 rounded-full shadow-lg text-2xl rotate-12">
                  💬
                </div>
                <p className="text-slate-700 text-xl leading-loose whitespace-pre-wrap font-medium">
                  {reflection}
                </p>
                <div className="mt-6 flex justify-end">
                   <div className="text-sm font-bold text-slate-400 bg-slate-100 py-1 px-3 rounded-full">
                     Generated by Gemini
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 text-center text-sm">
      <p className="font-medium mb-2">본 페이지는 중학생들의 올바른 독도 역사 인식과 평화적 문제 해결 능력을 위해 제작되었습니다.</p>
      <p>참고 자료: 독도 바로 알기: 지리, 역사, 그리고 평화적 해결 (수업 활용용 종합 보고서)</p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200">
      <HeroSection />
      <GeoSection />
      <HistorySection />
      <PeaceSection />
      <QuizSection />
      <ReflectionSection />
      <Footer />
    </div>
  );
}

