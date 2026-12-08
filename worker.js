export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Viralova backend test
    if (url.pathname === "/api/status") {
      return Response.json({
        success: true,
        app: "Viralova",
        message: "Viralova backend is working!"
      });
    }

    // Website files
    return env.ASSETS.fetch(request);
  }
};
