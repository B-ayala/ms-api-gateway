class GetHealthUseCase {
  execute() {
    return {
      status: "ok",
      service: "api-gateway",
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = GetHealthUseCase;
