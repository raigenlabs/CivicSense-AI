/**
 * CivicSense AI - ChatbotScreen Component
 * Active scheme card + AI Summary & Action Plan + Voice & Text Multi-modal Input
 * Multi-agent orchestration (Policy, Eligibility, Verification, Translation)
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Mic,
  MicOff,
  Plus,
  Bot,
  User,
  ShieldCheck,
  CheckCircle2,
  Volume2,
  VolumeX,
  FileText,
  RotateCcw,
  Sparkles,
  Paperclip,
  Check,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  MessageSquare,
  X
} from 'lucide-react';
import { PolicyScheme, ChatMessage, BlockchainVerificationCard, EligibilityResult, VerificationStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { DocumentPreviewCard, UploadedDocState } from './DocumentPreviewCard';

function cleanPlainText(text: string): string {
  if (!text) return '';
  return text
    // Remove headers (# Header, ## Header, etc.)
    .replace(/^#{1,6}\s+/gm, '')
    // Remove bold and italic formatting (**text**, *text*, __text__, _text_)
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    // Remove remaining stray asterisks or underscores used for emphasis
    .replace(/[\*\_]{1,2}/g, '')
    // Remove inline code ticks and code block backticks
    .replace(/```[\s\S]*?```/g, match => match.replace(/```/g, ''))
    .replace(/`([^`]+)`/g, '$1')
    // Remove bullet points starting with * or - at line starts
    .replace(/^[\*\-]\s+/gm, '')
    // Clean up multiple empty lines
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export const ChatbotScreen: React.FC = () => {
  const { activePolicyId, setActivePolicyId, targetLanguage } = useApp();
  const { user, token } = useAuth();

  const getAuthHeaders = (): Record<string, string> => {
    const activeToken = token || localStorage.getItem('civic_token');
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (activeToken) {
      headers['Authorization'] = `Bearer ${activeToken}`;
    }
    return headers;
  };

  const [activePolicy, setActivePolicy] = useState<PolicyScheme | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);

  // Voice Speech Recognition & Synthesis
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const speechRecognitionRef = useRef<any>(null);

  // Document Upload File state
  const [uploadedDoc, setUploadedDoc] = useState<UploadedDocState | null>(null);
  const [activeTrustBadge, setActiveTrustBadge] = useState<BlockchainVerificationCard | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load Active Scheme Details or Open Chat Mode
  useEffect(() => {
    async function initChatContext() {
      setLoading(true);
      try {
        if (activePolicyId) {
          const res = await fetch(`/api/policy/${activePolicyId}`);
          const data = await res.json();
          if (data.success) {
            const scheme: PolicyScheme = data.data;
            setActivePolicy(scheme);

            const aiRes = await fetch('/api/ai/chat', {
              method: 'POST',
              headers: getAuthHeaders(),
              body: JSON.stringify({
                userQuery: `Explain ${scheme.title} and summarize benefits`,
                activePolicyId: scheme.id,
                targetLanguage
              })
            });
            const aiData = await aiRes.json();
            if (aiData.success) {
              const initialMsg: ChatMessage = {
                id: `msg-${Date.now()}`,
                sender: 'assistant',
                content: aiData.data.messageText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                agentsUsed: aiData.data.agentsUsed,
                actionSteps: aiData.data.actionSteps,
                officialLinks: aiData.data.officialLinks,
                trustCard: aiData.data.trustCard,
                eligibilityReport: aiData.data.eligibilityReport
              };
              setMessages([initialMsg]);
            }
            return;
          }
        }

        // Open Chat Mode (No active policy bound)
        setActivePolicy(null);
        setMessages([]);
      } catch (err) {
        console.error('Failed to initialize chatbot:', err);
      } finally {
        setLoading(false);
      }
    }
    initChatContext();
  }, [activePolicyId, targetLanguage, token]);

  // Auto scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Handle Web Speech Recognition setup
  const toggleVoiceListening = () => {
    if (isListening) {
      if (speechRecognitionRef.current) speechRecognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported in this browser. Please type your query.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = targetLanguage === 'hi' ? 'hi-IN' : 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    speechRecognitionRef.current = recognition;
    recognition.start();
  };

  // Handle Web Speech Synthesis (Read Out Loud)
  const speakMessage = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (isSpeaking) {
        setIsSpeaking(false);
        return;
      }
      const cleanText = cleanPlainText(text);
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  // Asynchronous Blockchain Verification Trigger on [ Verify ] Click
  const handleVerifyDocument = async () => {
    if (!uploadedDoc) return;
    setIsVerifying(true);
    try {
      const res = await fetch('/api/blockchain/verify-doc', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          fileBase64: uploadedDoc.base64,
          fileName: uploadedDoc.name,
          fileSize: uploadedDoc.sizeFormatted,
          policyIdHint: activePolicy?.id
        })
      });
      const data = await res.json();
      if (data.success) {
        const card: BlockchainVerificationCard = data.data;
        setUploadedDoc(prev => prev ? { ...prev, verificationResult: card } : null);
        setActiveTrustBadge(card);

        // Add verification status notification message to chat thread
        const systemMsg: ChatMessage = {
          id: `verify-${Date.now()}`,
          sender: 'assistant',
          content: `Polygon Blockchain Verification Complete\n\nStatus: ${card.statusLabel}\n${card.details}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          trustCard: card,
          agentsUsed: ['PolygonSmartContract', 'TrustVerificationAgent']
        };
        setMessages(prev => [...prev, systemMsg]);
      }
    } catch (err) {
      console.error('Verification error:', err);
    } finally {
      setIsVerifying(false);
    }
  };

  // Handle Send Message
  const handleSendMessage = async (customQuery?: string) => {
    const query = (customQuery || inputText).trim();
    if (!query && !uploadedDoc) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: query || `Document Query: ${uploadedDoc?.name}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          userQuery: query,
          activePolicyId: activePolicy?.id,
          uploadedDocumentText: uploadedDoc?.textSnippet,
          uploadedDocumentData: uploadedDoc ? {
            mimeType: uploadedDoc.mimeType,
            base64: uploadedDoc.base64,
            name: uploadedDoc.name
          } : undefined,
          verificationCard: uploadedDoc?.verificationResult || activeTrustBadge || undefined,
          targetLanguage
        })
      });

      const data = await res.json();
      if (data.success) {
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          content: data.data.messageText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          agentsUsed: data.data.agentsUsed,
          actionSteps: data.data.actionSteps,
          officialLinks: data.data.officialLinks,
          trustCard: data.data.trustCard || uploadedDoc?.verificationResult,
          eligibilityReport: data.data.eligibilityReport
        };
        setMessages(prev => [...prev, botMsg]);

        if (isSpeaking) {
          speakMessage(botMsg.content);
        }
      }
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setLoading(false);
    }
  };

  // File Upload Handler with Instant Preview Card & Automatic AI Summary
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    const sizeFormatted = file.size < 1024 * 1024 ? `${Math.round(file.size / 1024)} KB` : `${sizeMB} MB`;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = (event.target?.result as string) || '';
      let base64 = dataUrl;
      if (dataUrl.includes('base64,')) {
        base64 = dataUrl.split('base64,')[1];
      }

      const isPdf = file.type === 'application/pdf' || file.name.endsWith('.pdf');
      const mimeType = file.type || (isPdf ? 'application/pdf' : 'image/png');

      const docState: UploadedDocState = {
        name: file.name,
        sizeFormatted,
        mimeType,
        base64,
        textSnippet: `[Uploaded document: ${file.name}]`,
        uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setUploadedDoc(docState);

      // Auto-trigger instant AI Summary directly below preview
      setLoading(true);
      try {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: getAuthHeaders(),
          body: JSON.stringify({
            userQuery: `Read and summarize this document (${file.name}). Provide plain-language summary, key benefits, eligibility, important dates, required documents, and major highlights.`,
            activePolicyId: activePolicy?.id,
            uploadedDocumentText: docState.textSnippet,
            uploadedDocumentData: {
              mimeType,
              base64,
              name: file.name
            },
            targetLanguage
          })
        });
        const data = await res.json();
        if (data.success) {
          const summaryMsg: ChatMessage = {
            id: `summary-${Date.now()}`,
            sender: 'assistant',
            content: data.data.messageText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            agentsUsed: data.data.agentsUsed,
            actionSteps: data.data.actionSteps,
            officialLinks: data.data.officialLinks
          };
          setMessages(prev => [...prev, summaryMsg]);
        }
      } catch (err) {
        console.error('Failed to summarize document:', err);
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-28 md:pb-8">
      {/* Header Banner: Scheme Mode vs Open Chatbot Mode */}
      {activePolicy ? (
        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-[16px] bg-[#FF4D0D]/10 text-[#FF4D0D] flex items-center justify-center font-bold text-lg shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F5F5F5] text-[#181818] px-2.5 py-0.5 rounded-full">
                  {activePolicy.category}
                </span>
                <span className="text-[10px] font-bold text-[#3DBE64] bg-[#3DBE64]/10 px-2 py-0.5 rounded-full flex items-center">
                  <ShieldCheck className="w-3 h-3 mr-1" /> Polygon Verified
                </span>
              </div>
              <h2 className="text-base md:text-lg font-bold text-[#181818] mt-1">{activePolicy.title}</h2>
              <p className="text-xs text-[#666666]">{activePolicy.department}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
            <button
              onClick={() => handleSendMessage(`Check my eligibility for ${activePolicy.title}`)}
              className="px-3.5 py-2 rounded-[12px] bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 text-white font-bold text-xs transition-all shadow-xs"
            >
              Check My Eligibility
            </button>
            <button
              onClick={() => setActivePolicyId(null)}
              className="px-3 py-2 rounded-[12px] bg-[#F5F5F5] hover:bg-[#ECECEC] text-[#666666] hover:text-[#181818] font-semibold text-xs border border-[#ECECEC] flex items-center transition-colors"
              title="Exit scheme context and return to open chatbot"
            >
              <X className="w-3.5 h-3.5 mr-1" /> Clear Scheme
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-[#1E1B22] text-white rounded-[24px] p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-[14px] bg-[#FF4D0D] text-white flex items-center justify-center font-bold text-xl shrink-0 mt-0.5">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#FF4D0D]/20 text-[#FF4D0D] text-[10px] font-bold">
                <Sparkles className="w-3 h-3" />
                <span>Open AI Assistant Mode</span>
              </div>
              <h1 className="text-base md:text-lg font-bold text-white leading-snug">
                Ask Anything About Schemes, Driving License, Tax or Upload Legal Documents
              </h1>
              <p className="text-xs text-[#CCCCCC] leading-relaxed pt-0.5">
                I am your direct Gemini-powered Assistant. You can ask me <strong>anything</strong> about <strong>Government Services</strong> (Driving License via Parivahan, Passport Seva, Aadhaar, PAN, Taxes), <strong>Welfare Schemes &amp; Eligibility</strong> (PM-Kisan, Ayushman Bharat, Mudra Loans, Housing), or click <strong>(+)</strong> below to upload any PDF or document for instant summary and Polygon blockchain verification in your regional language!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Blockchain Trust Badge Bar for Chat Session */}
      {activeTrustBadge && (
        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[18px] p-3 px-4 shadow-xs flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2.5">
            {activeTrustBadge.status === 'LATEST_OFFICIAL' && (
              <span className="flex items-center font-bold text-[#208840] bg-[#3DBE64]/10 px-2.5 py-1 rounded-full text-[11px]">
                🟢 Verified (100% Trust) — {activeTrustBadge.statusLabel}
              </span>
            )}
            {activeTrustBadge.status === 'OLDER_OFFICIAL' && (
              <span className="flex items-center font-bold text-[#805C00] bg-[#FFB800]/15 px-2.5 py-1 rounded-full text-[11px]">
                🟡 Verified (90% Trust) — {activeTrustBadge.statusLabel}
              </span>
            )}
            {activeTrustBadge.status === 'TAMPERED' && (
              <span className="flex items-center font-bold text-[#D32F2F] bg-[#FF5C5C]/15 px-2.5 py-1 rounded-full text-[11px]">
                🔴 Verification Failed — {activeTrustBadge.statusLabel}
              </span>
            )}
            {(activeTrustBadge.status === 'NOT_REGISTERED' || activeTrustBadge.status === 'NOT_FOUND') && (
              <span className="flex items-center font-bold text-[#666666] bg-[#F5F5F5] px-2.5 py-1 rounded-full text-[11px]">
                ⚪ Verification Unavailable
              </span>
            )}
            <span className="text-[#888888] font-mono text-[11px] hidden sm:inline">
              Tx: {activeTrustBadge.ledgerTxId.substring(0, 10)}...
            </span>
          </div>
          <a
            href={activeTrustBadge.polygonExplorerUrl || 'https://amoy.polygonscan.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-[#FF4D0D] font-bold hover:underline flex items-center shrink-0"
          >
            Polygon Explorer <ExternalLink className="w-3 h-3 ml-1" />
          </a>
        </div>
      )}

      {/* Uploaded Document Preview Card */}
      {uploadedDoc && (
        <DocumentPreviewCard
          uploadedDoc={uploadedDoc}
          onVerify={handleVerifyDocument}
          isVerifying={isVerifying}
          onRemove={() => {
            setUploadedDoc(null);
            setActiveTrustBadge(null);
          }}
          activeTrustStatus={uploadedDoc.verificationResult?.status}
        />
      )}

      {/* AI Summary and Action Plan Title Banner */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-[#FF4D0D]" />
          <h2 className="text-xs md:text-sm font-bold text-[#181818] uppercase tracking-wider">
            {activePolicy ? `AI Summary & Action Plan for ${activePolicy.title}` : 'AI Civic & Legal Conversation Stream'}
          </h2>
        </div>
        <button
          onClick={() => handleSendMessage(activePolicy ? `Summarize ${activePolicy.title} again` : 'How can I apply for driving licence?')}
          className="text-xs font-semibold text-[#666666] hover:text-[#FF4D0D] flex items-center"
        >
          <RotateCcw className="w-3 h-3 mr-1" /> Regenerate
        </button>
      </div>

      {/* Chat Messages Log Area */}
      <div className="space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className="flex items-center space-x-2 mb-1 px-1">
              {msg.sender === 'assistant' ? (
                <>
                  <div className="w-5 h-5 rounded-full bg-[#FF4D0D] text-white flex items-center justify-center text-[10px] font-bold">
                    c
                  </div>
                  <span className="text-[11px] font-bold text-[#181818]">CivicSense AI</span>
                  {msg.agentsUsed && (
                    <span className="text-[10px] text-[#999999] bg-[#F5F5F5] px-2 py-0.5 rounded-full">
                      {msg.agentsUsed.join(' • ')}
                    </span>
                  )}
                </>
              ) : (
                <>
                  <span className="text-[11px] font-bold text-[#666666]">{user?.name.split(' ')[0] || 'You'}</span>
                  <div className="w-5 h-5 rounded-full bg-[#1E1B22] text-white flex items-center justify-center text-[10px] font-bold">
                    <User className="w-3 h-3" />
                  </div>
                </>
              )}
            </div>

            {/* Message Bubble */}
            <div
              className={`p-5 rounded-[24px] max-w-2xl text-xs md:text-sm leading-relaxed shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-[#1E1B22] text-white rounded-tr-xs'
                  : 'bg-[#FFFFFF] text-[#181818] border border-[#ECECEC] rounded-tl-xs'
              }`}
            >
              <div className="whitespace-pre-wrap mb-2">{cleanPlainText(msg.content)}</div>

              {/* Step Roadmap / Action Plan Display */}
              {msg.actionSteps && msg.actionSteps.length > 0 && (
                <div className="mt-4 pt-3 border-t border-[#ECECEC] space-y-2">
                  <p className="text-xs font-bold text-[#181818] uppercase tracking-wider">
                    📋 Step-by-Step Action Guide:
                  </p>
                  <div className="space-y-1.5">
                    {msg.actionSteps.map((step, idx) => (
                      <div key={idx} className="flex items-start space-x-2 bg-[#F5F5F5] p-2.5 rounded-[12px]">
                        <span className="w-5 h-5 rounded-full bg-[#FF4D0D] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="text-xs text-[#181818] font-medium leading-snug">{cleanPlainText(step)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Official Links Buttons */}
              {msg.officialLinks && msg.officialLinks.length > 0 && (
                <div className="mt-4 pt-3 border-t border-[#ECECEC] space-y-2">
                  <p className="text-xs font-bold text-[#181818] uppercase tracking-wider flex items-center">
                    <ExternalLink className="w-3.5 h-3.5 text-[#FF4D0D] mr-1.5" /> Official Application & Government Portals:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {msg.officialLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3.5 py-2 rounded-[12px] bg-[#FF4D0D]/10 hover:bg-[#FF4D0D]/20 text-[#FF4D0D] font-bold text-xs transition-colors border border-[#FF4D0D]/20 shadow-xs"
                      >
                        {link.title} <ExternalLink className="w-3 h-3 ml-1.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Trust Dashboard Card Inline */}
              {msg.trustCard && (
                <div className={`mt-4 p-4 rounded-[20px] border ${
                  msg.trustCard.status === 'VERIFIED'
                    ? 'bg-[#3DBE64]/10 border-[#3DBE64]/30 text-[#181818]'
                    : msg.trustCard.status === 'TAMPERED'
                    ? 'bg-[#FF5C5C]/10 border-[#FF5C5C]/30 text-[#181818]'
                    : 'bg-[#F5F5F5] border-[#ECECEC] text-[#181818]'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {msg.trustCard.status === 'VERIFIED' ? (
                        <CheckCircle2 className="w-5 h-5 text-[#3DBE64]" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-[#FF5C5C]" />
                      )}
                      <span className="font-bold text-xs uppercase tracking-wider">
                        Document Trust Report ({msg.trustCard.status})
                      </span>
                    </div>
                    <span className="text-[10px] text-[#999999]">Block #{msg.trustCard.blockNumber}</span>
                  </div>

                  <p className="text-xs font-medium mb-2">{msg.trustCard.details}</p>
                  <div className="bg-[#FFFFFF]/80 p-2 rounded-[8px] font-mono text-[10px] text-[#666666] truncate">
                    SHA-256: {msg.trustCard.hash}
                  </div>
                </div>
              )}

              {/* Read Aloud Button */}
              {msg.sender === 'assistant' && (
                <div className="mt-3 pt-2 border-t border-[#ECECEC] flex items-center justify-between text-[11px] text-[#999999]">
                  <span>{msg.timestamp}</span>
                  <button
                    onClick={() => speakMessage(msg.content)}
                    className="flex items-center text-[#666666] hover:text-[#FF4D0D] font-semibold"
                  >
                    {isSpeaking ? <VolumeX className="w-3.5 h-3.5 mr-1 text-[#FF4D0D]" /> : <Volume2 className="w-3.5 h-3.5 mr-1" />}
                    {isSpeaking ? 'Stop Voice' : 'Listen'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 p-4 bg-[#FFFFFF] border border-[#ECECEC] rounded-[20px] w-52">
            <Bot className="w-4 h-4 text-[#FF4D0D] animate-bounce" />
            <span className="text-xs text-[#666666] font-medium">Gemini LLM processing...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Follow-up Quick Action Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => handleSendMessage('How can I apply for driving licence on Parivahan?')}
          className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#ECECEC] text-xs font-medium text-[#181818] hover:border-[#FF4D0D] whitespace-nowrap"
        >
          🚗 How to apply for Driving License?
        </button>
        <button
          onClick={() => handleSendMessage('What are the steps for passport application on Passport Seva?')}
          className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#ECECEC] text-xs font-medium text-[#181818] hover:border-[#FF4D0D] whitespace-nowrap"
        >
          🛂 Passport Seva Application
        </button>
        <button
          onClick={() => handleSendMessage('How to update address on Aadhaar online?')}
          className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#ECECEC] text-xs font-medium text-[#181818] hover:border-[#FF4D0D] whitespace-nowrap"
        >
          🆔 Aadhaar Address Update
        </button>
        <button
          onClick={() => handleSendMessage('Explain PM Kisan Samman Nidhi scheme details and application')}
          className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#ECECEC] text-xs font-medium text-[#181818] hover:border-[#FF4D0D] whitespace-nowrap"
        >
          🌾 PM-Kisan Scheme Details
        </button>
      </div>

      {/* Combined Voice & Text Input Bar */}
      <div className="fixed bottom-16 md:bottom-6 left-0 right-0 px-4 md:px-8 max-w-4xl mx-auto z-30">
        {uploadedDoc && (
          <div className="bg-[#1E1B22] text-white p-2.5 px-4 rounded-t-[16px] text-xs flex items-center justify-between border-t border-x border-[#333333]">
            <span className="flex items-center font-medium truncate max-w-md">
              <Paperclip className="w-3.5 h-3.5 mr-2 text-[#FF4D0D] shrink-0" />
              <span className="truncate">{uploadedDoc.name} ({uploadedDoc.sizeFormatted})</span>
              <span className="ml-2 text-[10px] bg-[#FF4D0D]/20 text-[#FF4D0D] px-2 py-0.5 rounded-full font-bold shrink-0">
                📄 Active Document
              </span>
            </span>
            <button onClick={() => { setUploadedDoc(null); setActiveTrustBadge(null); }} className="text-[#999999] hover:text-white font-bold ml-2">✕</button>
          </div>
        )}

        <div className="bg-[#FFFFFF] border border-[#ECECEC] rounded-[24px] p-2 shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex items-center space-x-2">
          {/* File Upload Button (+) */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-10 h-10 rounded-full bg-[#F5F5F5] hover:bg-[#ECECEC] text-[#181818] flex items-center justify-center transition-colors shrink-0"
            title="Attach Scanned Document, PDF, or Legal Copy for Multimodal OCR"
          >
            <Plus className="w-5 h-5" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt,image/*"
            className="hidden"
          />

          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
            placeholder={isListening ? 'Listening to voice query...' : 'Ask about driving license, passport, schemes, or upload a legal document...'}
            className="flex-1 bg-transparent text-sm text-[#181818] placeholder-[#999999] px-2 focus:outline-none"
          />

          {/* Microphone Voice Button */}
          <button
            onClick={toggleVoiceListening}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shrink-0 ${
              isListening
                ? 'bg-[#FF5C5C] text-white animate-pulse'
                : 'bg-[#F5F5F5] hover:bg-[#ECECEC] text-[#181818]'
            }`}
            title="Voice input via Web Speech API"
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Send Button */}
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || (!inputText.trim() && !uploadedDoc)}
            className="w-10 h-10 rounded-full bg-[#FF4D0D] hover:bg-[#FF4D0D]/90 disabled:opacity-40 text-white flex items-center justify-center transition-all shrink-0 shadow-xs"
            title="Send query"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

