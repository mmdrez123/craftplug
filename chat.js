(() => {
  const log = $("craftaiLog"),
    input = $("craftaiInput"),
    form = $("craftaiForm");
  const deviceSend = aiSend,
    deviceStop = $("localAiStop").onclick,
    clear = $("aiClear").onclick;
  let turns = [],
    controller;
  const sync = () => {
    localControls();
    $("craftaiSuggestions")
      .querySelectorAll("button")
      .forEach((b) => (b.disabled = localBusy));
    $("craftaiSuggestions").hidden = turns.length > 0 || localBusy;
  };
  $("aiClear").onclick = () => {
    clear();
    turns = [];
    sync();
    input.value = "";
    input.focus();
    localStatus(
      localEnabled ? "مدل محلی آماده است." : "گفت‌وگوی جدید · آنلاین",
    );
  };
  $("localAiStop").onclick = () =>
    controller ? controller.abort() : deviceStop();
  form.onsubmit = (e) => {
    e.preventDefault();
    if (localBusy || !input.value.trim()) return;
    const message = input.value;
    input.value = "";
    input.style.height = "";
    aiSend(message);
  };
  input.oninput = () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 144) + "px";
  };
  input.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      form.requestSubmit();
    }
  };
  aiSend = async (raw) => {
    const q = raw.trim();
    if (localBusy || !q) return;
    if (localEnabled) return deviceSend(q);
    if (localLoading) {
      input.value = q;
      localStatus("لطفاً تا پایان بارگیری مدل محلی صبر کنید.");
      return;
    }
    localBusy = true;
    sync();
    aiMessage(q, true);
    const draft = document.createElement("div");
    draft.className = "craftai-msg local-stream";
    draft.textContent = "در حال دریافت پاسخ…";
    log.append(draft);
    log.scrollTop = log.scrollHeight;
    localStatus("اتصال به سرویس آنلاین…");
    controller = new AbortController();
    let expired = false,
      answer = "",
      pending = "",
      done = false;
    const timer = setTimeout(() => {
      expired = true;
      controller.abort();
    }, 75000);
    const messages = [...turns.slice(-10), { role: "user", content: q }];
    try {
      const response = await fetch(
        "https://craftplug-advisor.sonic222390.workers.dev/chat",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            messages,
            profile: [$("aiServer").value, $("aiMC").value].join(" "),
          }),
        },
      );
      if (!response.ok) throw Error(String(response.status));
      localStatus("آنلاین · در حال پاسخ‌گویی");
      const reader = response.body
        .pipeThrough(new TextDecoderStream())
        .getReader();
      while (!done) {
        const next = await reader.read();
        if (next.done) break;
        pending += next.value;
        const lines = pending.split("\n");
        pending = lines.pop();
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          const part = line.slice(5).trim();
          if (part === "[DONE]") {
            done = true;
            break;
          }
          if (!part) continue;
          const chunk = JSON.parse(part);
          answer += chunk.choices?.[0]?.delta?.content ?? chunk.response ?? "";
        }
        const stick = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
        if (answer) draft.textContent = answer;
        if (stick) log.scrollTop = log.scrollHeight;
      }
      if (!answer.trim()) throw Error("empty");
      turns = [
        ...messages,
        { role: "assistant", content: answer.slice(0, 2000) },
      ].slice(-10);
      draft.remove();
      aiMessage(answer.trim());
      localStatus(
        done
          ? "آنلاین · پاسخ‌ها را پیش از اجرا بررسی کن."
          : "اتصال پیش از پایان پاسخ قطع شد.",
      );
    } catch (e) {
      draft.remove();
      if (controller.signal.aborted && !expired) {
        aiMessage(answer ? answer + "\n[پاسخ متوقف شد]" : "پاسخ متوقف شد.");
        localStatus("توقف به درخواست شما");
      } else {
        const reason =
          e.message === "429"
            ? "سقف درخواست‌ها پر شده است. یک دقیقه دیگر تلاش کن."
            : "ارتباط با سرویس آنلاین برقرار نشد.";
        localStatus(reason);
        if (answer) aiMessage(answer + "\n[پاسخ ناقص است]");
        else {
          aiMessage(reason + " پاسخ بعدی از راهنمای محلی است.");
          aiSafeAnswer(q);
        }
        if (!input.value) input.value = q;
      }
    } finally {
      clearTimeout(timer);
      controller = null;
      localBusy = false;
      sync();
    }
  };
  sync();
  if (aiHistory.length > 1)
    localStatus(
      "تاریخچهٔ قبلی روی دستگاه است. فقط پیام‌های جدید برای مدل ارسال می‌شوند.",
    );
})();
