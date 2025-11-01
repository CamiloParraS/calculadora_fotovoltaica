import React, { useState } from "react";

export default function SolarCalculator() {
  const [data, setData] = useState({
    consumoMensual: 4125,
    hsp: 3.9,
    wattPanel: 550,
    costoPorPanel: 2_100_000,
    costoKwh: 926,
  });

  const [showMonthly, setShowMonthly] = useState(false);

  // === CALCULOS ===
  const consumoDiario = data.consumoMensual / 30;
  const potenciaRequerida = consumoDiario / data.hsp;
  const paneles = Math.ceil((potenciaRequerida * 1000) / data.wattPanel);
  const potenciaTotal = (paneles * data.wattPanel) / 1000;
  const areaPorPanel = 2.1;
  const areaTotal = paneles * areaPorPanel;
  const costoTotalSistema = paneles * data.costoPorPanel;
  const ahorroMensual = data.consumoMensual * data.costoKwh;
  const ahorroAnual = ahorroMensual * 12;
  const roiMeses = costoTotalSistema / ahorroMensual;
  const roiAnios = costoTotalSistema / ahorroAnual;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Calculadora FotoVoltaica
          </h1>
          <p className="text-lg text-gray-600">
            Ingresa tu consumo y para obtener cuantos paneles necesitas y cuando
            se retorna la inversion
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Panel de Entrada */}
          <div className="card">
            <h2 className="text-2xl font-bold text-primary mb-6">
              Configuración
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Consumo Mensual (kWh)
                </label>
                <input
                  type="number"
                  name="consumoMensual"
                  value={data.consumoMensual}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  HSP (Horas Sol Pico)
                </label>
                <input
                  type="number"
                  name="hsp"
                  value={data.hsp}
                  onChange={handleChange}
                  step="0.1"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Potencia por Panel (W)
                </label>
                <input
                  type="number"
                  name="wattPanel"
                  value={data.wattPanel}
                  onChange={handleChange}
                  step="10"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Costo por Panel ($)
                </label>
                <input
                  type="number"
                  name="costoPorPanel"
                  value={data.costoPorPanel}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Ej: 2.500.000"
                />
                <p className="text-xs text-gray-500 mt-1"></p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Costo del kWh ($)
                </label>
                <input
                  type="number"
                  name="costoKwh"
                  value={data.costoKwh}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Panel de Resultados */}
          <div className="card">
            <h2 className="text-2xl font-bold text-primary mb-6">Resultados</h2>

            <div className="space-y-5">
              {/* Consumo Diario */}
              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600">Consumo Diario</p>
                <p className="text-2xl font-bold text-primary">
                  {consumoDiario.toFixed(1)} kWh/día
                </p>
              </div>

              {/* Paneles */}
              <div className="bg-green-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600">Paneles Necesarios</p>
                <p className="text-3xl font-bold text-success">
                  {paneles}{" "}
                  <span className="text-sm font-normal">unidades</span>
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {data.wattPanel} W c/u → {potenciaTotal.toFixed(1)} kWp total
                </p>
              </div>

              {/* Área */}
              <div className="bg-purple-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600">Área Requerida</p>
                <p className="text-2xl font-bold text-purple-700">
                  {areaTotal.toFixed(1)} m²
                </p>
              </div>

              {/* Costo Total */}
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
                <p className="text-sm text-gray-600">Inversión Total</p>
                <p className="text-3xl font-bold text-orange-600">
                  ${costoTotalSistema.toLocaleString("es-CO")}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {paneles} paneles × $
                  {data.costoPorPanel.toLocaleString("es-CO")} c/u
                </p>
              </div>

              {/* Ahorro y ROI */}
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-5 rounded-xl text-white">
                <div className="flex items-start gap-4">
                  <div>
                    <p className="text-sm opacity-90">
                      {showMonthly
                        ? "Ahorro Mensual Estimado"
                        : "Ahorro Anual Estimado"}
                    </p>
                    <p className="text-3xl font-bold">
                      $
                      {(showMonthly
                        ? ahorroMensual
                        : ahorroAnual
                      ).toLocaleString("es-CO")}
                    </p>
                  </div>

                  <div className="ml-auto inline-flex rounded bg-white/10 p-1">
                    <button
                      onClick={() => setShowMonthly(true)}
                      className={`px-3 py-1 rounded ${showMonthly ? "bg-white text-teal-700" : "text-white/70"}`}
                    >
                      Mensual
                    </button>
                    <button
                      onClick={() => setShowMonthly(false)}
                      className={`ml-2 px-3 py-1 rounded ${!showMonthly ? "bg-white text-teal-700" : "text-white/70"}`}
                    >
                      Anual
                    </button>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-white/30">
                  <p className="text-sm opacity-90">Retorno de Inversión</p>
                  <p className="text-2xl font-bold">
                    {showMonthly
                      ? roiMeses > 0
                        ? roiMeses.toFixed(1) + " meses"
                        : "—"
                      : roiAnios > 0
                        ? roiAnios.toFixed(1) + " años"
                        : "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
