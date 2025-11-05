const GetHealthUseCase = require('../../../application/usecases/getHealthUseCase');

class HealthController {
  constructor() {
    this.getHealthUseCase = new GetHealthUseCase();
  }

  getHealth(req, res) {
    const result = this.getHealthUseCase.execute();
    res.json(result);
  }
}

module.exports = HealthController;
