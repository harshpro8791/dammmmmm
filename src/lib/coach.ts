export function coachReply({ message, xp, streak, missionsDone, missionsTotal, weakAreas }: {
  message: string; xp: number; streak: number; missionsDone: number; missionsTotal: number; weakAreas: string[];
}) {
  // Rule-based coach (always available, no API key needed)
  const donePct = missionsTotal ? Math.round((missionsDone / missionsTotal) * 100) : 0;
  let reply = "";
  if (!message) {
    reply = `Today's focus: you are Level ${Math.floor(Math.sqrt((xp ?? 0) / 100)) + 1} with a ${streak ?? 0}-day streak. ${donePct >= 70 ? "Excellent pace — push one hard task first, then rest." : "Start with the easiest mission to build momentum, then tackle the hardest."} Weak areas to prioritize: ${(weakAreas ?? ["Mind Training", "Fitness"]).join(", ")}. Take a 10-minute break every 90 minutes.`;
  } else {
    const m = String(message).toLowerCase();
    if (m.includes("plan") || m.includes("schedule")) reply = `Your balanced day: Morning — hardest mission + mind training. Midday — fitness drill + lunch. Afternoon — detective/psychology lesson. Evening — chess puzzle + meditation. Night — 10 pages reading + plan tomorrow. You are at ${donePct}% of today's missions.`;
    else if (m.includes("break") || m.includes("tired") || m.includes("stress")) reply = "Recovery is training too. Take 10 minutes: box breathing (4-4-4-4), water, walk, no phone. Then return to one small mission. Consistency beats intensity.";
    else if (m.includes("motivat")) reply = `You have earned ${xp} XP and a ${streak}-day streak — that is real discipline. Shrink the next step to 2 minutes and start now. Momentum follows action, not the other way around.`;
    else if (m.includes("weak") || m.includes("improve")) reply = `Based on your activity, focus on: ${(weakAreas ?? ["Mind Training"]).join(", ")}. Do one small drill daily in each — 10 minutes beats 0 minutes. I will adjust difficulty as you improve.`;
    else reply = `Good question. Here is my coaching take: keep it simple, do one mission at a time, and protect your streak. You are at ${donePct}% today — ${donePct >= 50 ? "great momentum, finish strong!" : "start with the easiest mission now."}`;
  }
  return reply;
}
