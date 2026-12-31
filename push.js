import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm";

// PREENCHA ESTES 3 VALORES
const SUPABASE_URL = "https://SEU-PROJETO.supabase.co";
const SUPABASE_ANON_KEY = "SUA_CHAVE_ANON";
const VAPID_PUBLIC = "SUA_VAPID_PUBLIC";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function chave(base64) {
  const s = (base64 + "=".repeat((4 - (base64.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}

async function ativarPush() {
  try {
    if (!("PushManager" in window))
      return alert("Abra o app pelo ícone na Tela de Início.");
    if ((await Notification.requestPermission()) !== "granted")
      return alert("Permissão negada");
    await navigator.serviceWorker.register("/sw.js");
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: chave(VAPID_PUBLIC),
    });
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Entre na sua conta primeiro.");
    const { error } = await supabase.from("push_subscriptions").upsert({
      endpoint: sub.endpoint,
      user_id: user.id,
      subscription: sub.toJSON(),
    });
    alert(error ? error.message : "Notificações ativadas!");
  } catch (e) {
    alert(e.message);
  }
}

const botao = document.createElement("button");
botao.textContent = "🔔 Ativar notificações";
botao.style.cssText = "position:fixed;right:16px;bottom:110px;z-index:9999;padding:14px 18px;border:0;border-radius:99px;background:#0ea5e9;color:#fff;font-weight:700";
botao.onclick = ativarPush;
document.body.appendChild(botao);
