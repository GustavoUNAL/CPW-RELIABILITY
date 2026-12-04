/** FO-GE-033 de noviembre 2026, tomados de data/Costayaco/fallas y data/Acordionero/fallas. */
export type NovemberField = "costayaco" | "pad4";

export type NovemberFailure = {
  field: NovemberField;
  day: string;
  rf: string;
  file: string;
  units: string[];
  proceso: string;
  title: string;
  antecedentes: string;
  descripcion: string;
  analisis: string;
  acciones: string;
  partes: string;
  pruebas: string;
  mejora: string;
  observaciones: string;
};

export const NOVEMBER_FAILURES: NovemberFailure[] = [
  {
    field: "costayaco",
    day: "2026-11-01",
    rf: "RF01",
    file: "FO-GE-033_RF01 - 01-11-2026 - CPW06 - Tornillo actuador.xlsx",
    proceso: "Generación de energía",
    title: "A las 10:34 hrs la maquina CPW06 presento salida súbita (shutdown) por alta vibracion en todos los cilindros debido a knocking por estallidos no controlados en los…",
    antecedentes: "La maquina CPW06 se encontraba operando bajo parametros normales de operación en modo carga base, 828 kW, PF 0,99, 467 V, 60 Hz y 1800 rpm. Las corrientes instantaneas por linea, 984, 1107 y 1007 A. la maquina CPW06 se encontraba con un suministro de gas tratado proveniente de la MRU.",
    descripcion: "A las 10:34 hrs la maquina CPW06 presento salida súbita (shutdown) por alta vibracion en todos los cilindros debido a knocking por estallidos no controlados en los cilindros.",
    analisis: "Causa inmediata:\nDisparo del shutdown común por vibraciones elevadas en todos los cilindros debido a knocking por estallidos no controlados en los cilindros.\nCausa raiz:\nFalla del tornillo que sujeta le brazo del actuador de apertura y cierre a la alimentación de gas del motor, lo que ocasionó una perdida de control del flujo de combustible durante la operación de la maquina. Esto generó una mezcla erronea y combustión anormal en todos los cilindros; llevando al aumento de vibraciones por exceso de knocking (detonación), lo que activó la protección de la maquina y provocó la parada inmediata.\nEventos contribuyentes\nApagados no controlados de la maquina lo que pudo ocacionar una sobrecarga mecanica de los tornillos que sujeta el brazo del actuador llevandolos a una posible falla por fatiga.",
    acciones: "Se realizo cambio del tornillo de sujecion del brazo del actuador y ajuste del varillaje del sistema de control de combustible de la maquina",
    partes: "Cambio de tornillo de fijacion del actuador y ajuste del varillaje",
    pruebas: "Se realiza verificacion de funcionamiento posterior al ajuste del varillaje del sistema del actuador, se verificaron los parámetros operativos de la maquina y se restablecieron alarmas en el control del equipo; En coordinación con el operador del CCM se ingresa equipo en linea.",
    mejora: "En el proximo mantenimiento programado, realizar la revision y verificaicon del estado de los tornillos del sistema de alimentacion de combustible",
    observaciones: "Hora salida: 10:34\nHora ingreso: 11:30\nTiempo total del evento: 56 min (0,95 Hrs)",
    units: ["CPW06"],
  },
  {
    field: "costayaco",
    day: "2026-11-02",
    rf: "RF02",
    file: "FO-GE-033_RF02 - 02-11-2026 - SIN.xlsx",
    proceso: "Generación de energía",
    title: "A las 18:24 se presenta oscilacion de tension en el SIN, tension del sistema bajo hasta 29 Kv lo que genero la apertura de RL y eso a su vez ocaciono el shutdown…",
    antecedentes: "Antes de que se presentara el evento, el campo CYC se encontraba operando en paralelo con el SIN; los equipos de generacion CPW se encontraban trabajando bajo parametros normales entregando una carga aproximada de 6.290 kW, las maquinas CPW01, CPW02, CPW04 se encontraban operando con gas MQT a 157 psi, con 700, 700 y 900 Kw respectivamente; CPW03, CPW05, CPW06, CPW07 y CPW10 con gas tratado, con 700, 800, 800, 640 y 400 Kw respectivamente; Jinan 01 con gas Vonu a 14,5 psi, entregando 350 Kw y Jinan 02 con gas CYC a 8 psi, entregando 300 kw. CPW11 y CPW12 permanecían disponibles",
    descripcion: "A las 18:24 se presenta oscilacion de tension en el SIN, tension del sistema bajo hasta 29 Kv lo que genero la apertura de RL y eso a su vez ocaciono el shutdown general del campo CYC, la MRU quedo fuera de linea lo que genero la salidad de los equipos asociados a gas tratato adicional el shutdown ocaciono la salida de los equipos que se encontraban operando con gas MQT y VNU.",
    analisis: "Causa inmediata\nAl perder la referencia del SIN, las barras de media y baja tensión quedaron operando en isla con déficit de generación frente a la carga del campo. Las máquinas de media tensión salieron por subfrecuencia y subtensión.\nHipotesis de causa railz\nOscilacion de tension en el SIN, generando la pérdida de la referencia de la generacion de campo con respecto al SIN, dejando al parque de generación de CYC sin capacidad para sostener la carga en modo isla, lo que llevó al colapso de frecuencia y tensión en ambas barras.",
    acciones: "Se verificaron las alarmas activas, el historial de eventos y el estado de las máquinas después del evento. En coordinación con el CCM, las máquinas se mantuvieron en Stand By Disponible y se sincronizaron de acuerdo con la necesidad de carga del CCM.",
    partes: "",
    pruebas: "En coordinación con el operador del CCM, se arrancaron las máquinas de acuerdo con la demanda requerida, la disponibilidad de gas y la capacidad disponible del parque de generación.",
    mejora: "Se propone evaluar con Gran Tierra la implementación de un esquema de deslastre de carga que actúe ante la pérdida de la referencia del SIN.",
    observaciones: "Inicio del evento: 18:25 Hrs\nFin del evento: 18:48 Hrs\nTiempo total: 23 min (0,38 Hrs)\nFalla: Shutdown general por oscilacion tension en el SIN",
    units: [],
  },
  {
    field: "costayaco",
    day: "2026-11-06",
    rf: "RF03",
    file: "FO-GE-033_RF03 - 06-11-2026 - SDL - SD general .xlsx",
    proceso: "Generación de energía",
    title: "A las 00:32 del 06-11-2026, con el campo CYC en modo isla y actividad atmosférica en la zona, se presentaron dos perturbaciones en la red eléctrica del campo. La…",
    antecedentes: "Antes del evento del 06-11-2026, el parque de generación operaba con un despacho de 5.970 kW. CPW01, CPW02 y CPW03 tenían 700 kW cada una, CPW04, CPW05 y CPW06 850 kW cada una, CPW07 620 kW, y JIN-01 y JIN-02 350 kW cada una. CPW01, CPW02 y CPW04 se alimentaban con gas MQT a 132 psi; CPW03, CPW05, CPW06 y CPW07 con gas MRU a 25 psi; JIN-01 con gas VONU y JIN-02 con gas CYC19, ambas a 8,7 psi. A las 00:30, ante una alarma de tormenta eléctrica nivel 3 con lluvia y descargas atmosféricas en la zona, el campo CYC pasó a operar en modo isla de forma manual",
    descripcion: "A las 00:32 del 06-11-2026, con el campo CYC en modo isla y actividad atmosférica en la zona, se presentaron dos perturbaciones en la red eléctrica del campo. La primera, a las 00:32:07, produjo una subtensión con desbalance entre fases y la apertura de CPW04 y CPW05, mientras el resto de las máquinas se mantuvo en línea. La segunda, entre las 00:32:18 y las 00:32:21, produjo la pérdida de tensión en la barra y la apertura de las demás máquinas, con lo que salió la totalidad del parque de generación junto con CAT 1, 2 y 3, la turbina y la MRU.",
    analisis: "Causa inmediata\nLa salida del parque de generación se produjo por la apertura de los interruptores ante dos cortocircuitos asimétricos en la red del campo. A las 00:32:07 abrieron CPW04 y CPW05, con corrientes cercanas a 3.900 A y 2.100 A. Entre las 00:32:18 y las 00:32:21 dispararon CPW01 y CPW03 por sobrecorriente y CPW02 por corriente de secuencia negativa. En ese mismo intervalo abrieron CPW06, CPW07, JIN-01 y JIN-02, con la tensión de barra entre 73 V y 205 V.\nHipótesis de causa raíz\nComo hipotesis, se tiene que una descarga atmosférica sobre la red de distribución del PAD 2 originó cortocircuitos entre las fases L1 y L3 en los circuitos de los transformadores SDT 301 y SDT 302. Ante estas fallas externas, las protecciones de las máquinas abrieron sus interruptores. La hipótesis se sustenta en la coincidencia del evento con la tormenta eléctrica, en la apertura reportada de cinco fusibles de SDT 301 y SDT 302, en que la tensión L3-L1 fue la más baja en todas las máquinas y en que la corriente de la fase L2 fue un 72 % menor que las de L1 y L3 en CPW01 y CPW03..\nFactores contribuyentes\nLa operación en modo isla dejó al campo sin el aporte de cortocircuito ni el soporte de frecuencia del SIN, de modo que las máquinas fueron la única fuente que alimentó ambas fallas.",
    acciones: "Antes del restablecimiento se verificó el estado de las protecciones, de los interruptores y de los sistemas de control. El arranque y la sincronización de las máquinas se hicieron en coordinación con el operador del CCM, de acuerdo con la carga disponible.",
    partes: "",
    pruebas: "Se descargaron las alarmas en los controladores de las máquinas, y se verificaron sus parámetros operativos antes del arranque. A las 01:40 se estabilizó la generación de CPW02, CPW03 y CPW04 con gas MQT, y a las 01:41 el campo CYC se sincronizó con el SIN.",
    mejora: "Se recomienda al responsable de la red de distribución del campo identificar el punto de falla, para determinar la condición que originó los cortocircuitos y prevenir la salida del parque de generación ante eventos similares.",
    observaciones: "El tiempo fuera de línea fue de 01 h 08 min para CPW02, CPW03 y CPW04, desde las 00:32 hasta las 01:40, y de 00 h 29 min para JIN-02, desde las 00:32 hasta las 01:01. CPW01, CPW05, CPW06, CPW07 y JIN-01 quedaron disponibles a las 01:40, con un tiempo fuera de línea de 01 h 08 min cada una, desde las 00:32 hasta las 01:40. El tiempo fuera de línea acumulado fue de 09 h 33 min.",
    units: ["CPW02", "CPW03", "CPW04", "JIN-02", "CPW01", "CPW05", "CPW06", "CPW07", "JIN-01"],
  },
  {
    field: "costayaco",
    day: "2026-11-09",
    rf: "RF04",
    file: "FO-GE-033_RF04 - 09-11-2026 - CPW- 06.xlsx",
    proceso: "Generación de energía",
    title: "A las 23:31, la máquina CPW-06 salió de línea por actuación de la protección de potencia inversa, con -225 kW, y su carga pasó de 760 kW a 0 kW. La alimentación de…",
    antecedentes: "Antes del evento, la máquina CPW-06 operaba con alimentación de gas tratado desde la MRU. En la hora previa a la falla, la carga se mantuvo entre 700 y 760 kW, con un incremento transitorio cercano a 850 kW minutos antes de la falla. La presión del circuito HT presentaba una oscilación periódica continua entre 1,85 y 2,0 bar, mientras que la presión del circuito LT se mantuvo estable en 1,1 bar. En el mismo periodo, la válvula de 3 vías del circuito HT oscilaba de forma sostenida entre 5 % y 98 % de apertura con un periodo aproximado de 2 min.",
    descripcion: "A las 23:31, la máquina CPW-06 salió de línea por actuación de la protección de potencia inversa, con -225 kW, y su carga pasó de 760 kW a 0 kW. La alimentación de control de 24 VDC cayó a 14,6 V. En la inspección se encontró disparado el breaker de 24 VDC de la celda A+ y se localizó un cortocircuito en el circuito de control de la válvula de 3 vías del sistema HT.",
    analisis: "Causa inmediata\nUna falla eléctrica en el circuito de control de la válvula de 3 vías del sistema HT provocó el disparo del breaker de 24 VDC de la celda A+ y la caída de la alimentación de control a 14,6 V. La máquina salió de línea por actuación de la protección de potencia inversa.\nHipótesis de causa raíz\nComo hipotesis se tiene que la falla corresponde a un deterioro del aislamiento del actuador o de su cableado. La válvula ciclaba de forma continua entre 5 % y 98 % de apertura cada 2 min por inestabilidad del lazo de control de temperatura HT. La caída de tensión habría dejado al motor sin regulación de combustible con el interruptor de generador cerrado. Esa pérdida de torque explica la potencia inversa que sacó a la máquina de línea.",
    acciones: "Se aisló la falla eléctrica en el circuito de control de la válvula de 3 vías del sistema HT. Después se cargó el backup del PLC para restablecer su configuración, y se verificaron las variables de acceso. La máquina quedó en línea con la lógica de control restablecida.",
    partes: "",
    pruebas: "Se restablecieron las alarmas del sistema de control y se verificaron los parámetros operativos de la máquina. A las 03:00 se dio la orden de arranque, el motor alcanzó la velocidad de operación sin alarmas y a las 03:03 la máquina sincronizó nuevamente en línea",
    mejora: "Incluir en el plan de mantenimiento la revisión periódica de los ramales de 24 VDC en las celdas de control",
    observaciones: "Tiempo fuera de línea: 3 h 32 min de 23:31 a 03:03\nMotivo: falla eléctrica en el circuito de control de la válvula de 3 vías HT",
    units: ["CPW06"],
  },
  {
    field: "costayaco",
    day: "2026-11-15",
    rf: "RF05",
    file: "FO-GE-033_RF05 - 15-11-2026 - SDL - SD general .xlsx",
    proceso: "Generación de energía",
    title: "A las 06:53 la MRU salió de operación de forma automática, y con ello se interrumpió el suministro de gas tratado al parque de generación. Como consecuencia, salieron…",
    antecedentes: "El parque de generación Costayaco entregaba 4.760 kW. Las máquinas CPW-03, CPW-05, CPW-07 y CPW-11 estaban en línea con gas tratado suministrado por la MRU, con cargas de 620 kW, 700 kW, 600 kW y 350 kW respectivamente, para un total de 2.270 kW en este combustible. Las máquinas CPW-06, CPW-10 y CPW-12 estaban disponibles en espera. Las demás máquinas operaban con gas MQT, VNU-19 y CYC.\nA las 06:01, el sistema atendía una demanda total de 11,76 MW, con 4,76 MW de las máquinas a gas COPOWER, 2,20 MW de las máquinas diésel y 3,30 MW de la turbina de Soenergy. Tenía una reserva de 3,4 MW. Las máquinas operaban bajo parámetros normales, y su lógica de control está configurada para ordenar la parada automática ante la salida de servicio de la MRU.",
    descripcion: "A las 06:53 la MRU salió de operación de forma automática, y con ello se interrumpió el suministro de gas tratado al parque de generación. Como consecuencia, salieron de línea las máquinas que operaban con este combustible: CPW-03, CPW-05, CPW-07 y CPW-11. Las máquinas alimentadas con gas MQT, VNU y CYC continuaron en operación.\nA las 07:13 el personal de Soenergy informó que la salida de la MRU fue ocasionada por una perturbación en la red.",
    analisis: "Causa inmediata\nLa pérdida del suministro de gas tratado por la salida de la MRU, junto con la pérdida de sus señales de operación, activó la lógica de control y las protecciones de las máquinas CPW-03, CPW-05, CPW-07 y CPW-11. Estas ordenaron la apertura de los interruptores y la parada de las máquinas.\nHipótesis de causa raíz\nLa salida de la MRU fue ocasionada por una perturbación en la red eléctrica, según lo informado por Soenergy. Esto es consistente con la frecuencia del barraje, que alcanzó 62,9 Hz en el momento del evento y evidencia una pérdida de carga en el sistema. La causa de la perturbación y la condición que llevó a la salida de la MRU son externas al parque de generación, y quedan sujetas a confirmación.",
    acciones: "Se verificaron las alarmas activas y el historial de eventos de los controladores de las máquinas CPW-03, CPW-05, CPW-07 y CPW-11. una vez la MRU retornó al servicio se monitorearon las variables de operación durante el arranque, la sincronización y la toma de carga de las máquinas.",
    partes: "",
    pruebas: "Previamente se restablecieron las alarmas en los controladores. Las máquinas sincronizaron y tomaron carga, y se verificó que las variables de operación quedaran dentro de los rangos normales de funcionamiento. Una vez restablecido el suministro de gas tratado, y en coordinación con el operador del CCM, se arrancaron las máquinas CPW-03, CPW-05, CPW-07 y CPW-11 según la demanda requerida y la capacidad disponible del sistema.",
    mejora: "Establecer, en coordinación con el CCM, un protocolo de arranque secuencial de las máquinas para eventos de salida de la MRU. El protocolo debe definir el orden de arranque, las verificaciones previas a la sincronización y los tiempos de espera después de restablecido el gas tratado. El objetivo es reducir el tiempo de restablecimiento del parque de generación.",
    observaciones: "CPW-03: 5 h 16 min fuera de línea.\nCPW-05: 5 h 32 min fuera de línea.\nCPW-07: 5 h 30 min fuera de línea.\nCPW-11: 5 h 18 min fuera de línea.\nCausa: suministro de gas tratado MRU.",
    units: ["CPW03", "CPW05", "CPW07", "CPW11"],
  },
  {
    field: "costayaco",
    day: "2026-11-16",
    rf: "RF06",
    file: "FO-GE-033_RF06 - 16-11-2026 - SD general .xlsx",
    proceso: "Generación de energía",
    title: "A las 00:05, una descarga atmosférica en el pórtico provocó una falla en la red. Las máquinas del parque de generación aportaron corriente a esa falla, con caídas de…",
    antecedentes: "El 16-11-2026 a las 00:00 el parque de generación operaba aislado del Sistema Interconectado Nacional con una carga total de 3.350 kW repartida en seis máquinas. CPW-01 tenía 600 kW, CPW-02 650 kW y CPW-04 750 kW, las tres con gas MQT a 158 psi. CPW-05 tenía 750 kW con gas tratado. JIN-01 tenía 350 kW con gas de Vonu a 10 psi y JIN-02 250 kW con gas CYC a 7,5 psi.",
    descripcion: "A las 00:05, una descarga atmosférica en el pórtico provocó una falla en la red. Las máquinas del parque de generación aportaron corriente a esa falla, con caídas de tensión entre 10 y 19 % y corrientes superiores al 200 % de la nominal, sus protecciones abrieron los breakers de generador en menos de 1,3 s.",
    analisis: "Causa inmediata\nLas protecciones de las máquinas abrieron sus breakers de generador mientras aportaban corriente a una falla en la red del campo. En CPW-01, CPW-02 y CPW-03 actuó la sobrecorriente I>> etapa 2. La apertura de los breakers con carga produjo un rechazo de carga, que llevó a sobrevelocidad y a parada de la lógica de control.\nHipótesis de causa raíz\nSe plantea como hipótesis que la descarga atmosférica en el pórtico originó una falla en la red de distribución del campo, de una magnitud y duración que llevó a operar a las protecciones de la red y a las de las máquinas dentro del mismo intervalo de tiempo. Durante la falla, las máquinas registraron una caída de tensión y un aporte de corriente que alcanzaron los ajustes de la protección de sobrecorriente I>> etapa 2 en CPW-01, CPW-02 y CPW-03, y de la protección de vector shift en CPW-04.",
    acciones: "Se descargaron y revisaron los registros de eventos y alarmas de las máquinas. Se restablecieron las alarmas de protección, se verificaron los parámetros de operación y, en coordinación con el CCM, se arrancaron y sincronizaron las máquinas según la demanda del campo.",
    partes: "",
    pruebas: "Después de restablecer las alarmas, las máquinas se arrancaron y sincronizaron en coordinación con el CCM, según la demanda del campo. JIN-02 entró en línea a las 01:24, JIN-01 a las 01:31, CPW-03 a las 01:36, CPW-04 a las 02:17 y CPW-02 a las 02:32. Las cinco tomaron carga y se verificó que tensión, frecuencia y potencia estuvieran dentro de los rangos normales de operación.",
    mejora: "En el próximo mantenimiento o parada programada, inspeccionar los breakers de generador de las máquinas que abrieron con corriente de falla",
    observaciones: "Tiempo fuera de línea:\nCPW-01: 5 h 35 min\nCPW-02: 2 h 27 min\nCPW-03: 1 h 31 min\nCPW-04: 2 h 12 min\nCPW-05: 10 h 38 min\nJIN-01: 1 h 26 min\nJIN-02: 1 h 19 min\nCausa: Descarga atmosférica",
    units: ["CPW01", "CPW02", "CPW03", "CPW04", "CPW05", "JIN-01", "JIN-02"],
  },
  {
    field: "costayaco",
    day: "2026-11-19",
    rf: "RF07",
    file: "FO-GE-033_RF07 - 19-11-2026 - detonación.xlsx",
    proceso: "Generación de energía",
    title: "A las 11:23, la máquina CPW06 registró una alarma por temperatura de la mezcla de admisión MAT y salió de servicio por una parada de la lógica de control, que abrió…",
    antecedentes: "A las 10:59 del 19-11-2026 el parque de generación atendía una demanda total de 12,92 MW. La máquina CPW06 había vuelto a línea a las 10:33, después de estar fuera de servicio por orden del CCM desde las 03:28. Operaba en modo carga base con 800 kW, sobre una capacidad disponible de 1.040 kW, alimentada con gas tratado de la MRU a una presión de suministro de 50 psi. La máquina CPW04 operaba en modo reparto con 860 kW, sobre una capacidad disponible de 1.000 kW, alimentada con gas del campo Moqueta MQT a una presión de suministro de 134 psi.",
    descripcion: "A las 11:23, la máquina CPW06 registró una alarma por temperatura de la mezcla de admisión MAT y salió de servicio por una parada de la lógica de control, que abrió el interruptor del generador y detuvo el motor. Como hipótesis se tiene que la temperatura de la mezcla de admisión aumentó por una disminución en la capacidad de disipación de calor del circuito de refrigeración LT.\nDespués de la parada se despresurizó el circuito LT y se revisaron las condiciones del sistema de refrigeración. Una vez verificadas las condiciones de operación, se autorizó el arranque y la máquina volvió al parque de generación en modo carga base.",
    analisis: "Causa inmediata\nEn la máquina CPW06, la temperatura de la mezcla de admisión MAT superó el límite de protección y activó la parada de la lógica de control a las 11:23, con 612 kW. En la máquina CPW04, la detonación activó la parada de la lógica de control a las 11:49, con 796 kW.\nHipótesis de causa raíz\nEn CPW06, como hipótesis se tiene que bajó la capacidad de enfriamiento del circuito LT por aire acumulado o menor caudal de refrigerante. La MAT subió con la máquina en carga parcial y se normalizó después de despresurizar el circuito.\nEn CPW04, como hipótesis se tiene que cambiaron las condiciones de combustión por la composición del gas MQT o por el ángulo de encendido. La detonación subió al mismo tiempo en todos los cilindros monitoreados..",
    acciones: "Se despresurizó el circuito de refrigeración LT.\nSe verificaron las condiciones de operación del circuito LT y de la máquina.\nSe coordinó con el CCM el regreso de la máquina a línea.\nSe arrancó y sincronizó la máquina, que quedó en línea a las 11:57.",
    partes: "",
    pruebas: "Después de normalizar el circuito LT, la máquina CPW06 arrancó, se sincronizó y quedó en línea a las 11:57, en coordinación con el CCM. En la primera hora de operación se comprobó que la temperatura de la mezcla de admisión MAT se mantuvo estable entre 45 °C y 50 °C, con la máquina en unos 500 kW. Queda pendiente comprobar el comportamiento térmico de la máquina con su carga habitual.",
    mejora: "Se propone incluir en la rutina de operación la verificación de la presión del circuito LT y la purga de aire antes de dar carga a la máquina después de cada parada.",
    observaciones: "Tiempo fuera de línea\nCPW06: 0 h 33 min, desde las 11:23 hasta las 11:56.\nCPW04: 0 h 11 min, desde las 11:49 hasta las 12:00.\nCPW06: Parada de la lógica de control por temperatura de la mezcla de admisión MAT.\nCPW04: Parada de la lógica de control por detonación.",
    units: ["CPW06", "CPW04"],
  },
  {
    field: "costayaco",
    day: "2026-11-19",
    rf: "RF07",
    file: "FO-GE-033_RF07 - 19-11-2026 - detonación.xlsx",
    proceso: "Generación de energía",
    title: "Durante la operación del grupo electrógeno CPW-04 se presentó un evento de combustión anormal, identificado como detonación en uno de los cilindros, condición que…",
    antecedentes: "El equipo CPW-04 se encontraba operando de manera estable, con una potencia activa aproximada de 800 kW, alimentado con gas proveniente del campo Moqueta (MQT), a una presión de suministro de 134 psi. Durante la operación, a las 11:49 horas, se presentó un evento de detonación en uno de los cilindros, ocasionando la salida automática del equipo de servicio Shutdown. Posteriormente, luego de realizar las verificaciones y normalizar las condiciones de suministro de gas combustible, se coordinó con el Centro de Control de Operaciones CCM su reincorporación al sistema de generación, ingresando nuevamente en línea a las 12:00 horas.",
    descripcion: "Durante la operación del grupo electrógeno CPW-04 se presentó un evento de combustión anormal, identificado como detonación en uno de los cilindros, condición que generó una desviación en el comportamiento normal del motor y ocasionó la activación de las protecciones correspondientes, provocando la salida automática del equipo de servicio.\nPosterior al evento, se realizó la revisión del sistema de control y de las condiciones de suministro de gas combustible, incluyendo la inspección de la estación de regulación y la línea de alimentación proveniente del campo Moqueta (MQT).",
    analisis: "El evento se asocia preliminarmente a una posible alteración de las condiciones de combustión, posiblemente relacionada con variaciones en las características del gas combustible. Sin embargo, se requiere correlacionar los registros operativos y los resultados de las inspecciones para establecer la causa raíz de manera concluyente.",
    acciones: "Se verifica el sistema de control y los parámetros del motor tras el disparo por detonación. Se inspecciona la estación de regulación y la línea de suministro de gas MQT, Se ajusta y estabiliza el sistema de enfriamiento, suministro de gas para normalizar la temperatura por debajo de los límites críticos, asegurando las condiciones óptimas antes de la sincronización y reingreso en línea del equipo en coordinación con el CCM.",
    partes: "",
    pruebas: "Equipo CPW-04 habilitado para operación, a las 12:00 hrs sujeto al seguimiento de sus parámetros de combustión, vibraciones y estabilidad durante el servicio.",
    mejora: "",
    observaciones: "El equipo ingresó en línea satisfactoriamente a las 12:00 hrs (11 minutos después de la falla).\nSe recomienda al personal operadores de gas mantener estricto seguimiento a los parámetros de calidad y temperatura del gas MQT para evitar nuevos disparos por detonación.",
    units: ["CPW04"],
  },
  {
    field: "costayaco",
    day: "2026-11-21",
    rf: "RF08",
    file: "FO-GE-033_RF08 - 21-11-2026 - MRU.xlsx",
    proceso: "Generación de energía",
    title:
      "A las 14:55 se presentó una perturbación eléctrica de origen externo en el circuito de 34,5 kV de Villagarzón. Las tend…",
    antecedentes:
      "El 21 de noviembre de 2026 el parque de Generación Costayaco operaba con una carga total aproximada de 6.200 kW. Las unidades CPW-01, CPW-02 y CPW-04 funcionaban con gas MQT a 152 psi. CPW-11 y los equipos Jinan 01 y 02 funcionaban con gas CYC y gas Vonu. CPW-10 y CPW-12 estaban disponibles.\n\nLas unidades CPW-03, CPW-05, CPW-06 y CPW-07 funcionaban con gas tratado proveniente de la MRU. En el momento del evento estaban en paralelo con parámetros eléctricos normales y aportaban en conjunto cerca de 2.740 kW, CPW-03 con 627 kW, CPW-05 con 730 kW, CPW-06 con 686 kW y CPW-07 con 697 kW, a 60,0 Hz.",
    descripcion:
      "A las 14:55 se presentó una perturbación eléctrica de origen externo en el circuito de 34,5 kV de Villagarzón. Las tendencias de los controladores registraron el evento unos 2 a 3 segundos antes de la salida de las unidades, la tensión de barra subió de forma transitoria de 462 V a 485 V, y hubo oscilaciones de potencia activa y reactiva en CPW-06 y CPW-07 y una variación de potencia reactiva en CPW-03. Los grupos electrógenos soportaron la perturbación dentro de sus márgenes de diseño y ninguna de sus protecciones eléctricas actuó.\n\nAl mismo tiempo, la unidad MRU, que suministra el gas tratado, salió de operación de forma automática. Al recibir la señal de salida de la MRU, el sistema de control de los motores Jenbacher activó la secuencia de parada segura Shutdown salida por MRU",
    analisis:
      "Causa inmediata\n\nEl 21 de noviembre de 2026, a las 14:55, salieron de servicio las unidades CPW-03, CPW-05, CPW-06 y CPW-07, que operan con gas tratado suministrado por la MRU.\nLa salida no se debió a una falla interna de los grupos electrógenos, sus protecciones eléctricas no actuaron y los parámetros de operación estaban dentro de rango de operación cuando llegó la señal de parada.\n\nHipótesis de causa raíz\n\nEl evento iniciador fue una perturbación eléctrica en la red externa, asociada a una alarma por sobrecorriente en el circuito de 34,5 kV de Villagarzón que reportó el operador de red, las tendencias de los controladores muestran una sobretensión transitoria en la barra, de 462 V a 485 V, y oscilaciones de potencia activa y reactiva unos dos a tres segundos antes de la parada. y el personal de Soenergy reportó como causa probable una perturbación eléctrica.",
    acciones:
      "Se revisaron las alarmas y el historial de eventos de CPW-03, CPW-05, CPW-06 y CPW-07. Las unidades no presentaron daños; se restablecieron las alarmas y, en coordinación con el CCM, quedaron disponibles en reserva (Stand By) para sincronizar cuando la MRU volviera a operar.",
    partes: "",
    pruebas:
      "Se restablecieron las alarmas en los controladores y se verificaron los parámetros de operación de las unidades CPW-03, CPW-05, CPW-06 y CPW-07, sin encontrar anomalías. Las unidades quedaron disponibles en reserva (Stand By). El arranque y la sincronización se harán en coordinación con el operador del CCM, según la demanda y la disponibilidad de gas tratado de la MRU.",
    mejora:
      "Validar con el equipo de operación en campo el protocolo de salida y de entrada de la MRU.",
    observaciones:
      "CPW03: salida 14:55, entrada 17:07, fuera de servicio 2 h 12 min.\nCPW05: salida 14:55, entrada 16:43, fuera de servicio 1 h 48 min.\nCPW06: salida 14:55, entrada 16:52, fuera de servicio 1 h 57 min.\nCPW07: salida 14:55, entrada 16:44, fuera de servicio 1 h 49 min.\nCausa: Salida de la MRU.",
    units: ["CPW03", "CPW05", "CPW06", "CPW07"],
  },
  {
    field: "costayaco",
    day: "2026-11-25",
    rf: "RF09",
    file: "FO-GE-033_RF09 - 25-11-2026 - CPW-07.xlsx",
    proceso: "Generación de energía",
    title:
      'A las 11:14:14 del 25-11-2026, la CPW-07 disparó por "3000 Shd Comun IE650", y el interruptor de generador abrió. Al mo…',
    antecedentes:
      "El 25-11-2026 el parque operaba aislado del SIN. A las 10:14 la demanda era de 9,81 MW, con 2,8 MW de reserva y 1,9 MW de potencia rodante disponible. La CPW-07 entregaba 630 kW en reparto de carga, alimentada con gas tratado de la MRU. Del mismo suministro dependían CPW-03, CPW-05 y JIN-11, y entre las cuatro unidades sumaban 2.370 kW. Entre las 10:48 y las 10:57 la temperatura de entrada de gas a la MRU fluctuó. Hacia las 11:06 cambió de nivel y a las 11:14:00 marcaba 99,00. La temperatura de gas CYC subió de forma sostenida y llegó a 109,78. Desde las 11:08 aproximadamente, la intensidad de detonación aumentó al mismo tiempo en la mayoría de los cilindros.",
    descripcion:
      'A las 11:14:14 del 25-11-2026, la CPW-07 disparó por "3000 Shd Comun IE650", y el interruptor de generador abrió. Al momento del disparo la unidad entregaba 584 kW. Las condiciones eléctricas eran normales: 59,99 Hz, tensiones y corrientes balanceadas. Esto ubica el origen de la falla en el motor, con detonación generalizada como causa más probable. La unidad se restableció y volvió a sincronizar a las 11:18:10, tras 3 min 56 s fuera de línea.',
    analisis:
      'Causa inmediata\n\nLa CPW-07 salió de servicio porque actuó la protección por alta detonación (High Knock) del control del motor. Desde las 11:08 la intensidad de detonación subió al mismo tiempo en la mayoría de los cilindros. Antes del disparo la potencia ya había bajado de 630 a 584 kW, debido a que se estaba reduciendo carga para contener la detonación. Al no lograr mantenerla dentro del límite de la protección, a las 11:14:14 ejecutó el shutdown de seguridad "3000 Shd Comun IE650".\n\nHipótesis de causa raíz\n\nLa hipótesis es una variación de gas en la MRU. El aumento de la temperatura de proceso habría entregado al motor un gas con menor número de metano, más propenso a detonar. Esto explica que la detonación apareciera en todos los cilindros a la vez, mientras la temperatura del gas seguía subiendo. Como hipótesis alterna está una temperatura de mezcla elevada por el intercooler o el circuito de agua de baja temperatura.',
    acciones:
      "Se revisaron las alarmas y eventos del sistema de control y se confirmó que el disparo correspondió a la protección por alta detonación del control del motor. También se inspeccionaron los principales parámetros operativos y eléctricos del generador.",
    partes: "",
    pruebas:
      "Después del rearme, la unidad arrancó a las 11:16:15 y alcanzó velocidad nominal. La sincronización se completó a las 11:18:10, y desde ahí la unidad tomó carga en reparto con velocidad estable de 1.800 rpm.",
    mejora:
      "Se propone vigilar la temperatura del gas a la salida de la MRU. Si sale de rango y es posible de realizar, el operador coordina su corrección con operaciones de la MRU y traslada carga a unidades con otro suministro de gas.",
    observaciones: "Fuera de línea 3 min 56 s (11:14:14 a 11:18:10), por disparo por alta detonación",
    units: ["CPW07"],
  },
  {
    field: "costayaco",
    day: "2026-11-27",
    rf: "RF10",
    file: "FO-GE-033_RF10 - 27-11-2026 - SD General.xlsx",
    proceso: "Generación de energía",
    title:
      "A las 06:09 se presentó la apertura del RL, lo cual dejó el sistema en isla con un desbalance de carga y sobrefrecuencia de hasta 63,9 Hz. Sin el soporte del…",
    antecedentes:
      "El 27 de noviembre de 2026, el sistema de generación del campo operaba dentro de sus parámetros normales. Atendía una demanda de 11,32 MW con diez unidades en servicio, generación a gas Copower y Jinan, la turbina Taurus 60, un grupo diésel y 2,0 MW importados del SIN. Ninguna unidad registró alarmas antes del evento. La reserva rodante efectiva en isla era de unos 2,0 MW, y parte de la generación a gas dependía del gas tratado en la MRU",
    descripcion:
      "A las 06:09 se presentó la apertura del RL, lo cual dejó el sistema en isla con un desbalance de carga y sobrefrecuencia de hasta 63,9 Hz. Sin el soporte del SIN, la turbina de SoEnergy salió de línea, seguida por el disparo de las unidades a gas tratado MRU (CPW-07, CPW-03 y CPW-05). Esto provocó el colapso de frecuencia y la salida de las unidades a gas Moqueta y del campo Vonu.",
    analisis:
      "Causa inmediata:\nLa perturbación transitoria en la red externa provocó una caida de tensión y la apertura del RL, dejando el sistema en isla con sobrefrecuencia. La perturbación también sacó de línea la MRU, lo que interrumpió el gas tratado y causó la salida de CPW-07, CPW-03 y CPW-05, sumado a la salida de la turbina. El déficit de generación llevó la frecuencia a 49–53 Hz y las protecciones de baja frecuencia sacaron las demás unidades.\n\nHipótesis de causa raíz:\nSe tiene como hipótesis que la apertura del RL, originada por una perturbación en la red externa, dejó el sistema en isla con un desbalance de carga superior a su capacidad de respuesta. La salida simultánea de la MRU interrumpió el gas tratado de tres unidades, redujo aún más la generación disponible y llevó al colapso de frecuencia, ante el cual las protecciones actuaron de forma oportuna.",
    acciones:
      "Se revisaron los registros de eventos y alarmas de las unidades para el análisis de la falla y la elaboración del informe preliminar.",
    partes: "",
    pruebas:
      "En coordinación con el operador del CCM, se realizó el arranque escalonado de los equipos de acuerdo con la demanda requerida y la capacidad disponible del sistema. Se restablecieron las alarmas en los controles de los equipos involucrados y se verificó que sus parámetros operativos se encontraran dentro de los rangos normales.",
    mejora:
      "Se recomienda implementar un protocolo de restablecimiento de la generación después de un SD general, que defina la secuencia de arranque de las unidades según la disponibilidad de gas",
    observaciones:
      "CPW-02: 48 min\nCPW-04: 1 h 13 min\nJIN-01: 1 h 31 min\nJIN-02: 1 h 41 min\nCPW-01: 3 h 01 min\nCPW-07: 4 h 51 min\nCPW-03: 5 h 08 min\nCausa: SD General campo CYC.",
    units: ["CPW02", "CPW04", "JIN-01", "JIN-02", "CPW01", "CPW07", "CPW03"],
  },
  {
    field: "costayaco",
    day: "2026-11-29",
    rf: "RF11",
    file: "FO-GE-033_RF11 - 29-11-2026 - SD General.xlsx",
    proceso: "Generación de energía",
    title:
      "A las 06:20 se produjo un shutdown general en el campo Costayaco, originado por la salida de la turbina de generación SoEnergy, que actuaba como referencia e…",
    antecedentes:
      "El 29-11-2026 el campo Costayaco operaba en isla, sin aporte del SIN, con una demanda de 9,19 MW. La generación a gas Copower aportaba 5,09 MW, la turbina de SoEnergy 3,28 MW y las unidades diésel 0,82 MW, con una reserva rodante de 2,0 MW y todos los equipos en condiciones normales de operación. A las 06:20 se produjo la salida de la turbina SoEnergy, que derivó en el shutdown general del campo y en la pérdida total de la generación.",
    descripcion:
      "A las 06:20 se produjo un shutdown general en el campo Costayaco, originado por la salida de la turbina de generación SoEnergy, que actuaba como referencia eléctrica del sistema. Con la pérdida de esta referencia, las demás unidades salieron de línea en cascada. Primero salió la turbina SoEnergy, luego los equipos asociados al sistema de gas tratado y, por último, los equipos asociados a los sistemas de gas de Moqueta y del campo Vonú.",
    analisis:
      "Causa inmediata\n\nEl origen del evento fue el disparo de la turbina SoEnergy, que operaba como unidad de referencia de frecuencia y tensión del sistema en isla. Con su salida se perdieron 3,28 MW de generación, mientras la reserva rodante disponible era de 2,0 MW. El déficit de potencia activa y reactiva produjo una caida de tensión al 79 % de la nominal, que activó el disparo externo de los interruptores de CPW04, CPW05 y CPW07. El rechazo de carga posterior llevó a CPW01, CPW02 y CPW03 a 71 Hz, con actuación de la protección G f>2, y el sistema terminó en un colapso en cascada.\n\nHipótesis de causa raíz\n\nSe plantea como hipótesis una falla interna de la turbina SoEnergy como evento inicial. La propagación hasta la pérdida total de la generación se atribuye a un despacho con una reserva rodante inferior a la potencia de la unidad mayor, lo que incumple el criterio de seguridad N-1.",
    acciones:
      "Se analizaron los registros de eventos, alarmas y variables eléctricas de los generadores CPW para reconstruir la secuencia de disparos y elaborar el informe preliminar de falla.",
    partes: "",
    pruebas:
      "1. En coordinación con el operador del CCM, se dejaron los equipos disponibles para el arranque según la demanda requerida y la capacidad disponible del sistema.\n2. Se restablecieron las alarmas en los controladores y se verificaron los parámetros operativos de los equipos involucrados antes de su sincronización.",
    mejora:
      "Se recomienda implementar un protocolo de restablecimiento de la generación después de un SD general, que defina la secuencia de arranque de las unidades según la disponibilidad de gas",
    observaciones:
      "CPW-01: salida 06:20, entrada 07:11, fuera de servicio 51 min\nCPW-02: salida 06:20, entrada 07:05, fuera de servicio 45 min\nCPW-03: salida 06:20, entrada 11:10, fuera de servicio 4 h 50 min\nCPW-04: salida 06:20, entrada 07:23, fuera de servicio 1 h 03 min\nCPW-05: salida 06:20, entrada 11:25, fuera de servicio 5 h 05 min\nCPW-07: salida 06:20, entrada 11:00, fuera de servicio 4 h 40 min\nJINAN-1: salida 06:20, entrada 08:50, fuera de servicio 2 h 30 min\nJINAN-2: salida 06:20, entrada 08:55, fuera de servicio 2 h 35 min",
    units: ["CPW01", "CPW02", "CPW03", "CPW04", "CPW05", "CPW07", "JIN-01", "JIN-02"],
  },
  {
    field: "costayaco",
    day: "2026-11-30",
    rf: "RF12",
    file: "FO-GE-033_RF12 - 30-11-2026 -CPW11-CPW12.xlsx",
    proceso: "Generación de energía",
    title:
      "A las 05:11 horas, los equipos de generación CPW11 y CPW12 recibieron de forma simultánea una orden remota de parada por comunicación mientras operaban en pa…",
    antecedentes:
      "El 30 de noviembre de 2026 el Centro de Generación Costayaco operaba bajo parámetros normales, con una carga total de 5.530 kW y ocho máquinas de Copower en línea. CPW11 y CPW12 operaban en paralelo con 365 y 372 kW. A las 05:11 ambos equipos liberaron carga por una orden remota de parada recibida por comunicación y quedaron en vacío hasta su reconexión a las 05:14 horas.",
    descripcion:
      "A las 05:11 horas, los equipos de generación CPW11 y CPW12 recibieron de forma simultánea una orden remota de parada por comunicación mientras operaban en paralelo bajo condiciones normales. La orden abrió sus interruptores de generador y sacó 737 kW de la barra. Un minuto antes, ambos controladores habían registrado la pérdida momentánea del nodo CAN ID 28. Los motores permanecieron operativos en vacío y reingresaron en línea en reparto de carga a las 05:14 horas, mediante cierre del interruptor.",
    analisis:
      "Causa inmediata\n\nApertura de los interruptores de generador de CPW11 y CPW12 por una orden de parada remota recibida por comunicación con los equipos. Se produjo una salida total de 737 kW, y los motores permanecieron operativos en vacío.\n\nHipótesis de causa raíz\n\nComo hipótesis se tiene que el equipo maestro de comunicación que envía órdenes a los controladores DEIF perdió momentáneamente el enlace con CPW11 y CPW12 hacia las 05:10 horas. Al restablecer comunicación, habría emitido una orden de parada a ambos equipos de forma simultánea. Como factor contribuyente se considera una perturbación en la red de comunicaciones o en su alimentación común.",
    acciones:
      "Se revisaron las conexiones, bornes y terminales del bus de comunicación CAN en los tableros de control de CPW11 y CPW12, sin evidenciar conductores sueltos ni daños en el cableado.",
    partes: "",
    pruebas:
      "A las 05:14 horas se cerraron los interruptores de generador en coordinación con el operador del CCM. Ambos equipos tomaron carga en rampa y quedaron operativos en reparto de carga, con potencia, tensión y frecuencia estables.",
    mejora:
      "Se recomienda hacer seguimiento semanal de los registros de alarmas y eventos de los controladores DEIF de CPW11 y CPW12.",
    observaciones:
      "Tiempo fuera de línea\n\nCPW11: 3 minutos 15 segundos, desde las 05:11:22 hasta las 05:14:37 horas.\nCPW12: 3 minutos 17 segundos, desde las 05:11:16 hasta las 05:14:33 horas.\n\nCausa: Apertura de los interruptores de CPW11 y CPW12 por una orden de parada remota.",
    units: ["CPW11", "CPW12"],
  },
  {
    field: "pad4",
    day: "2026-11-01",
    rf: "RF01",
    file: "FO-GE-033_RF01 - 1-11-2026 - G801 - Detonaciones.xlsx",
    proceso: "Generación de energía",
    title: "El equipo G-801 presentó un incremento en la frecuencia de detonaciones durante la operación, acompañado de variaciones en las vibraciones del motor y fluctuaciones…",
    antecedentes: "Antes del evento, el G-801 operaba en modo reparto de carga, aportando 1.145 kW, 524 kVAr, FP 0,90 y 1.796 rpm, alineado con gas de producción y gas Tisquirama. Se reportaron altos niveles de vibración en el equipo. Al momento del evento, la FR de GNC aumentó 13,9 MSCF/H (de 11,4 a 25,3 MSCF/H).",
    descripcion: "El equipo G-801 presentó un incremento en la frecuencia de detonaciones durante la operación, acompañado de variaciones en las vibraciones del motor y fluctuaciones en las variables de funcionamiento. A las 15:59 h el equipo superó los límites de operación seguros y el sistema de control activó la protección automática, generando una parada inmediata por las detonaciones presentadas.",
    analisis: "Causa inmediata:\nIncremento en la frecuencia de detonaciones en el sistema de combustión del motor, lo que activó la protección automática y provocó el shutdown del G-801.\nHipótesis de causa raíz:\nPosible variación en la composición del gas Tisquirama suministrado al centro de generación, asociada al aumento de la tasa de flujo de GNC (de 11,4 a 25,3 MSCF/H) y a la alineación de un módulo Tisquirama previa al evento. Estas variaciones habrían incrementado la frecuencia de detonaciones hasta superar los límites de operación segura y activar la protección automática del G-801.\nFactores contribuyentes:\nSe evidenció el aumento de la tasa de flujo de GNC de 11,4 a 25,3 MSCF/H, con caída de presión de la cisterna de 3.250 a 2.700 psi en una hora; la alineación de un módulo de gas Tisquirama previa al evento, operando en mezcla con gas de producción; y los altos niveles de vibración reportados antes del evento.",
    acciones: "Se verificó el estado de la máquina, se resetearon las alarmas y se realizó seguimiento a las variables operacionales y a los niveles de vibración para verificar el comportamiento del equipo. Se derrateó el centro de generación debido a las condiciones del suministro de gas Tisquirama en operación.",
    partes: "",
    pruebas: "A las 16:05 h se dio arranque al generador G-801, se verificó el comportamiento de la máquina y se evidenciaron cambios en la composición de la mezcla de gas asociados a las condiciones del suministro de gas Tisquirama en operación. Como medida preventiva, se derrateó el centro de generación por la condición que generó dicho suministro de gas, y a las 16:07 h el generador sincronizó y cerró interruptor. El equipo permaneció en servicio bajo seguimiento para verificar su estabilidad operacional.",
    mejora: "Realizar seguimiento a los niveles de vibración y detonación del generador G-801 durante su operación\nEn conjunto con operación en campo garantizar que los gases alineados cumplan con los requisitos minimos para la operación de los equipos",
    observaciones: "Hora de salida: 15:59\nHora de ingreso: 16:07\nTotal parada: 8 min (0,13 hrs)\nMotivo: Shutdown por detonacion debido a cambio en la composicion del gas",
    units: ["G-801"],
  },
  {
    field: "pad4",
    day: "2026-11-05",
    rf: "RF02",
    file: "FO-GE-033_RF02 - 5-11-2026 - G801 - G806 - G807 - Detonaciones.xlsx",
    proceso: "Generación de energía",
    title: "El equipo G-801 presento un incremento en la frecuencia de detonaciones superando el limite permitido de operación segura ocasionando que el sistema de control…",
    antecedentes: "Antes del evento los equipos de generacion de CPW se encontraban operando en modo reparto de carga, entregando aproximadamente 4.315 Kw repartidos de la siguiente manera; G801 - 1.045KW, G-805 - 1.090KW, G806 - 1.090KW, G807 - 1.090KW, los equipos G-802, G-804 y J320-1 se encontraban en Standby y el equipo G-803 se encontraba en activididades de mantenimiento preventivo; La generacion se encontraba trabajando bajo suministro de gas proveniente de Producion,TGI, GNC Tisquirama. Durante el día se presentaron variacioncion en las tasas de flujo del suministro de gas disponible y salidas e ingresos intermitentes del GNC.",
    descripcion: "El equipo G-801 presento un incremento en la frecuencia de detonaciones superando el limite permitido de operación segura ocasionando que el sistema de control activara la proteccion automatica y generara una parada inmediata a las 14:13.\nEl equipo G-806 presento un incremento en la frecuencia de detonaciones superando el limite permitido de operación segura ocasionando que el sistema de control activara la proteccion automatica y generara una parada inmediata a las 14:13.\nEl equipo G-807 presento un incremento en la frecuencia de detonaciones superando el limite permitido de operación segura ocasionando que el sistema de control activara la proteccion automatica y generara una parada inmediata a las 14:13.\nEl equipo G-805 presento un incremento en la frecuencia de detonaciones pero no supero el limite permitido de operacion segura lo que no genero una parada inmediata",
    analisis: "Causa inmediata:\nIncremento en la frecuencia de detonaciones en el sistema de combustión de los motores, lo que activó la protección automática y provocó la parada por seguridad (shutdown) de los equipos G-801, G-806 y G-807.\nHipótesis de causa raíz:\nPosible variación en el flujo (FR) del suministro de gas, debido a las intermitencias y caídas a cero del GNC registradas durante el día. Esto habría ocasionado un bache de gas que alteró la composición del gas suministrado y elevó la frecuencia de detonaciones hasta superar los límites de operación segura, activando la protección automática de los equipos G-801, G-806 y G-807\nFactores contribuyentes:\nSe evidenció que el flujo (FR) de GNC presentó fluctuaciones continuas durante todo el día, llegando incluso a registrar valores de cero. Esta inestabilidad pudo generar un bache de gas y cambios en la composición de la mezcla, afectando directamente la estabilidad y operación de los equipos. adicional se debe tener en cuenta que a esa misma hora se salio de linea el G5 de aggreko, quienes reportaron que la salida del equipo se debio a altas detonaciones.",
    acciones: "Se verificó el estado de la máquinas, se resetearon las alarmas y se realizó seguimiento a las variables operacionales y a los niveles de vibración para verificar el comportamiento de los equipos.",
    partes: "",
    pruebas: "Se da arranque nuevamente a los equipos y se verifica el comportamiento de las variables termodinamicas sin encontrar desviaciones, en conjuto con el CCM se sincronizan equipos. Los equipos quedan bajo seguimiento para verificar su estabilidad operacional.\nEquipos reingresan nuevamente en operacion de la siguiente manera\nG-801 14:24\nG-806 14:24\nG-807 14:26",
    mejora: "Realizar seguimiento a los niveles de vibración y detonación del generadoes de CPW durante su operación\nSe recomienda al operador del suministro de gas que informe de manera oportuna cuando se estan realizando maniobras o se presenten novedades con el suministro de gas.",
    observaciones: "Hora de salida / Ingreso:\nG-801 14:13 / 14:24 (11 min / 0,18 hrs)\nG-806 14:13 / 14:24 (11 min / 0,18 hrs)\nG-807 14:13 / 14:26 (13 min / 0,22 Hrs)\nMotivo: Shutdown por detonacion debido fluctuaciones en la FR del gas",
    units: ["G-801", "G-806", "G-807"],
  },
  {
    field: "pad4",
    day: "2026-11-10",
    rf: "RF03",
    file: "FO-GE-033_RF03 - 10-11-2026 - G801-G802-G803-G807 - Sobrecarga.xlsx",
    proceso: "Generación de energía",
    title: "El equipo G-801 presento oscilacion en la carga que venia entregando hasta el punto de llegar a aportar 1439 Kw (>111%) en un instante, un carga mayor a la potencia…",
    antecedentes: "Antes del evento el centro de generacion de CPW se encontraban entregando 4,4 MW con los equipos G801-G803-G807 operando en modo reparto de carga, entregando aproximadamente 3.330 Kw repartidos de la siguiente manera; G801-1.093 KW, G803-1.100KW, G807-1.090KW, el equipo G802 se encontraba operando en carga base entregando 1100 KW; los equipos G804-G805-G806 se encontraban en Standby; La generacion se encontraba trabajando bajo suministro de gas proveniente de Producion,TGI, GNC San roque, las maquinas se encontraban operando sin novedades operacionales.",
    descripcion: "El equipo G-801 presento oscilacion en la carga que venia entregando hasta el punto de llegar a aportar 1439 Kw (>111%) en un instante, un carga mayor a la potencia nominal del equipo (1400 Kw), debido a esto la maquina presento detonaciones elevadas lo que activo la proteccion de la maquina y salio de linea.\nEl equipo G-803 presento oscilacion en la carga que venia entregando hasta el punto de llegar a aportar 1785 Kw (>137%) en un instante, un carga mayor a la potencia nominal del equipo (1400 Kw), la maquina salio de linea debido a proteccion activada por el interruptor principal (Breaker).\nEl equipo G-807 presento oscilacion en la carga que venia entregando hasta el punto de llegar a aportar 1645 Kw (>122%) en un instante, un carga mayor a la potencia nominal del equipo (1400 Kw), debido a esto la maquina presento detonaciones elevadas lo que activo la proteccion de la maquina y salio de linea.\nEl equipo G-802 presento shutdown por baja frecuencia del sistema 46,2 Hz",
    analisis: "Causa inmediata:\nLas unidades G801, G803 y G807 asumieron instanteamente carga y llegaron a entregar entre 111 % y 137 % de su potencia nominal. G807 y G801 salieron por parada de protección por detonación, G803 que fue el que tuvo el pico de carga entregando unos 1785 kW y salio por proteccion externa del interruptor (Breaker). La maquina G802 se disparó por baja frecuencia (46,2 Hz)\nHipótesis de causa raíz:\nEl 10/11/2026, alrededor de las 14:00, la barra de PAD4 sufrió un colapso rápido de frecuencia, que bajó de 60 a unos 45 Hz, y de tensión, que cayó a cerca del 60 %. Esto ocurrió por un déficit súbito de generación frente a la demanda, Las unidades que se encontraban en operacion no pudieron absorber esta condicion ya que en ese instante se encontraban operaban entre el 84–92 % de su capacidad nominal, cerca de su límite. Ese escalón las llevó a la sobrecarga lo que genero altas detonaciónes y salida de operacion por proteccion.",
    acciones: "Se verificó el estado de la máquinas, se resetearon las alarmas y se realizó seguimiento a las variables operacionales para verificar el comportamiento de los equipos.",
    partes: "",
    pruebas: "Se da arranque nuevamente a los equipos y se verifica el comportamiento de las variables termodinamicas sin encontrar desviaciones, en conjuto con el CCM se sincronizan equipos. Los equipos quedan bajo seguimiento para verificar su estabilidad operacional.\nEquipos reingresan nuevamente en operacion de la siguiente manera\nG-801 15:07\nG-802 15:45\nG-803 15:22\nG-807 15:57",
    mejora: "Establecer en conjunto con gran tierra la causa del aumento instanteneo de carga de los equipos",
    observaciones: "Hora de salida / Ingreso:\nG-801 14:00 / 15:07 (1:07 min / 1,11 hrs)\nG-802 14:00 / 15:45 (1:45 min / 1,75 hrs)\nG-803 14:00 / 15:22 (1:22 min / 1,36 hrs)\nG-807 14:00 / 15:57 (1:57 min / 1,95 Hrs)\nMotivo: Shutdown por sobrecarga",
    units: ["G-801", "G-802", "G-803", "G-807"],
  },
  {
    field: "pad4",
    day: "2026-11-12",
    rf: "RF04",
    file: "FO-GE-033_RF04 - 12-11-2026 - G801-G802-G803-G804-G805-G806-G807 - Sobrecarga.xlsx",
    proceso: "Generación de energía",
    title: "Todas la unidades que se encontraban en reparto de carga salieron por proteccion debido a altas detonaciones a causa de el incremento instanteneo de la potencia…",
    antecedentes: "Antes del evento el centro de generacion de CPW se encontraban entregando 8.650 KW con los equipos G801-G803-G805-G806-G807 operando en modo reparto de carga, entregando aproximadamente 5.580 Kw repartidos de la siguiente manera; G801-1.040 KW, G803-1.050 KW, G805-1160KW, G806-1160KW G807-1.090KW, el equipo G802, G804 y J320 se encontraban operando en carga base entregando 1120KW, 1100Kw y 850KW respectivamente; no se tenian equipos en Standby; La generacion se encontraba trabajando bajo suministro de gas proveniente de Producion,TGI, GNC San roque, las maquinas se encontraban operando sin novedades operacionales.",
    descripcion: "Todas la unidades que se encontraban en reparto de carga salieron por proteccion debido a altas detonaciones a causa de el incremento instanteneo de la potencia requerida por el sistema, a continuacion se muestra los equipos, y la carga maxima alcanzada antes del shutdown\nEquipo Potencia instalada (kW) Carga máxima (kW) % de carga\nG-801 1400 1642 126 %\nG-803 1400 1439 111 %\nG-805 1400 1655 123 %\nG-806 1400 1527 113 %\nG-807 1400 1571 116 %\nJ320- 1000 1158 129 %\nG-802 1400 - -\nG-804 1400 - -\nEl equipo J320 duro alrededor de 65 segundos en operacion con 1,2 Mw hasta que la frecuencia bajo a 46,5 y salio de linea por falla en la red.\nLos equipos G802 y G804 no fueron afectados instantaneamente por el evento ya que se encontraban en modo reparto de carga, trabajaron unos minutos pero por desbalanceo de frecuencia del sistema se sacaron controladamente para restablecer las condiciones del campo.",
    analisis: "Causa inmediata:\nLa generación del campo llegó a operar con una demanda superior a su capacidad efectiva disponible. Las unidades CPW en reparto de carga (G-801, G-803, G-805, G-806 y G-807) asumieron de inmediato la carga que pedía el campo y llegaron a entregar entre el 111 % y el 126 % de su potencia nominal. En esa condición de sobrecarga los motores entraron en detonación, y la protección por detonación los fue apagando en cascada. La maquina J320-1, que estaba en carga base, quedó sosteniendo la barra sola hasta llegar al 129 % de su nominal y a 46,5 Hz, y posterior a esto salio de linea.\nHipótesis de causa raíz:\nEl dia 12/11/2026 hacia las 16:58 se habría producido un déficit súbito de generación frente a la demanda, el aumento brusco de potencia y la posibilidad de que el sistema de gestión de potencia (PMS) repartiera ese déficit entre las unidades en reparto de CPW entregado carga por encima de su nominal (1432–1711 kW), las llevó a operar entre el 111 % y el 126 % Sin margen para absorber el escalón, los motores entraron en detonación y la protección los sacó de operación.",
    acciones: "Se verificó el estado de la máquinas, se resetearon las alarmas y se realizó seguimiento a las variables operacionales para verificar el comportamiento de los equipos.",
    partes: "",
    pruebas: "Se da arranque nuevamente a los equipos y se verifica el comportamiento de las variables termodinamicas sin encontrar desviaciones, en conjuto con el CCM se sincronizan equipos. Los equipos quedan bajo seguimiento para verificar su estabilidad operacional.\nEquipos reingresan nuevamente en operacion de la siguiente manera\nG-801 17:31\nG-802 18:22\nG-803 17:31\nG-804 18:25\nG-805 17:33\nG-806 17:46\nG-807 17:55\nJ320 19:17",
    mejora: "Establecer en conjunto con gran tierra la causa del aumento instanteneo de carga de los equipos",
    observaciones: "Hora de salida / Ingreso:\nG-801 16:59/ 17:31 (0:32 min / 0,53 hrs)\nG-803 16:59 / 17:31 (0:32 min / 0,53 hrs)\nG-805 16:59/ 17:33 (0:34 min / 0,56 hrs)\nG-806 16:59 / 17:46 (0:47 min / 0,78 hrs)\nG-807 16:59 / 17:55 (0:56/ 0,93 hrs)\nJ320 16:59 / 19:17 (2:18 / 2,3 hrs)\nMotivo: Shutdown por sobrecarga",
    units: ["G-801", "G-802", "G-803", "G-804", "G-805", "G-806", "G-807", "J320"],
  },
  {
    field: "pad4",
    day: "2026-11-19",
    rf: "RF05",
    file: "FO-GE-033_RF05 - 19-11-2026 - G801 Rev.xlsx",
    proceso: "Generación de energía",
    title: "A las 11:16 a. m., el generador G-801 salió de servicio (shutdown) por protección contra detonaciones. El sistema de control detectó golpeteos anormales cada vez más…",
    antecedentes: "Antes del evento el centro de generación CPW-PAD4 operaba con 5 equipos en reparto de carga: G-801 con 1.130 kW, G-803 con 1.140 kW, G-805 con 1.175 Kw, G-806 con 1.170 Kw y G-807 con 1.175 kW. Entre los cinco aportaban alrededor de 5.790 kW, y todos trabajaban alrededor del 87 % de su capacidad nominal. G-802, G-804 y J320-1 se encontraban en Standby, El combustible que alimentaba el centro de generacion era una mezcla de tres fuentes: GNC de la cisterna #2 (S-06277, procedencia San Roque), gas TGI y gas de producción.",
    descripcion: "A las 11:16 a. m., el generador G-801 salió de servicio (shutdown) por protección contra detonaciones. El sistema de control detectó golpeteos anormales cada vez más fuertes y frecuentes en los cilindros, por lo que detuvo la máquina para evitar daños mecánicos",
    analisis: "Causa Inmediata\nA las 11:16:37 a. m. el G-801 salió de operación cuando su sistema de protección activó el “Shutdown por detonación”. La intensidad de la detonación en sus cilindros superó el límite permitido, con picos de 87 a 100 Hz en los cilindros 4 y 9, después de presentarse repetidas alarmas de “Knocking motor” entre las 10:57 y las 11:14 a. m. En ese instante de tiempo las maquinas G-803, G-805, G-806 y G-807 presentaron detonaciónes altas, aunque sin llegar a que el sistema activara la proteccion.\nHipotesis Causa Raiz\nSe cree que la causa raiz es el cambio de calidad del gas entregado, debido a que desde las 10:00 a. m. la cisterna de gas natural comprimido estaba perdiendo presión y entregaba menos gas. Ese faltante se cubrió con otras fuentes (gas TGI y gas de producción), que tienen una composición distinta. Con esa mezcla, todos los motores empezaron a presentar detonaciones de manera mas continua. El G-801 fue el más sensible y el primero en llegar al límite y el sistema activo su proteccion. adicional todos los equipos trabajaban cerca del 87 % de su capacidad, lo que los dejaba con poco margen para tolerar los cambios de composicion de gas.",
    acciones: "Se verificó el estado de la máquina, se resetearon las alarmas y se realizó seguimiento a las variables operacionales para verificar el comportamiento del equipo",
    partes: "",
    pruebas: "A las11:22 se da arranque nuevamente al equipo G-801, se verifica el comportamiento de las variables termodinamicas sin encontrar desviaciones, en conjuto con el CCM se sincroniza equipo. El equipo quedan bajo seguimiento para verificar su estabilidad operacional.",
    mejora: "Envio y analisis de informacion del suministro de gas entregado al centro de generacion CPW PAD4 para determinar desviaciones que lleven a las salidas de los equipos por Heavy Knocking",
    observaciones: "Hora de salida: 11:16\nHora de ingreso: 11:22\nTotal parada: 6 min (0,10 hrs)\nMotivo: Shutdown por Heavy Knoking",
    units: ["G-801"],
  },
  {
    field: "pad4",
    day: "2026-11-20",
    rf: "RF06",
    file: "FO-GE-033_RF06 - 20-11-2026 - G801.xlsx",
    proceso: "Generación de energía",
    title: "Sobre las 00:24 el equipo presento Shutdown por temperatura del sistema HT (entrada), llegando a los 92,15 °C antes del apagado.",
    antecedentes: "El equipo G-801 se encontraba en standby y fue requerido para ingresar en operación alrededor de las 00:11 debido a un aumento de carga del campo, antes de la falla el equipo G-801 se encontraba entregando al sistema 1.035 Kw con parametros termodinamicos estables, el equipo se estaba alimentado con una mezcla de gas de producción, TGI y GNC San Roque, a una presión de entrada de aproximadamente 41 psi.",
    descripcion: "Sobre las 00:24 el equipo presento Shutdown por temperatura del sistema HT (entrada), llegando a los 92,15 °C antes del apagado.",
    analisis: "Causa inmediata\nAumento de temperatura del sistema HT (entrada) del motor, superando el límite permitido hasta llegar a los 92,15 °C, lo que activó la protección y generó el shutdown del equipo\nCausa Raiz\nDaño en el servomotor de la válvula de 3 vías del sistema de refrigeración HT del equipo G-801. Esto ocasionó el disparo de la protección eléctrica del sistema de control, impidiendo que la válvula regulara el flujo. Como consecuencia, la temperatura HT aumentó hasta superar los límites permitidos, generando el apagado del equipo",
    acciones: "Se realizó el cambio del servomotor, se realizo seguimiento continuo a las variables termodinamicas del equipos, se verifica continuamente la estabilidad en en las temperaturas del sistema de refrigeracion de la maquina.",
    partes: "",
    pruebas: "Se realiza reingreso del generador G801 en reparto de carga verificando el comportamiento de las variables termodinámicas estables.",
    mejora: "Ejecucion de mantenimiento preventivo a servomotor y sistema de control valvula 3V sistema HT.",
    observaciones: "Hora de salida: 00:24\nHora de ingreso: 01:30\nTotal parada: 1:06 min (1,1 hrs)\nMotivo: Shutdown alta temperatura HT (entrada) debido a daño servomotor valvula 3V",
    units: ["G-801"],
  },
];
