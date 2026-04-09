export default async function handler(req, res) {
  const body = req.body;

  // Slack URL 인증 (처음 연결할 때 필요)
  if (body.type === "url_verification") {
    return res.status(200).send(body.challenge);
  }

  const event = body.event;

  // 봇 멘션했을 때만 반응
  if (event && event.type === "app_mention" && !event.bot_id) {
    const text = event.text;

    // 지금은 테스트용 (그대로 출력)
    const reply = `받은 메시지: ${text}`;

    // Slack에 답장 보내기
    await fetch("https://slack.com/api/chat.postMessage", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.SLACK_BOT_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        channel: event.channel,
        text: reply
      })
    });
  }

  // Slack에 OK 응답
  res.status(200).end();
}
