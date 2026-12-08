export const rooms = [
  {
    id: 'ascenso',
    number: '01',
    title: 'El ascenso de Porfirio Díaz',
    period: '1876',
    tagline: 'Del Plan de Tuxtepec a la presidencia',
    summary:
      'En 1876, Porfirio Díaz se levantó en armas con el Plan de Tuxtepec contra el gobierno de Sebastián Lerdo de Tejada. Tras la batalla de Tecoac y la renuncia de Lerdo, Díaz asumió la presidencia, inaugurando el periodo conocido como Porfiriato.',
    hotspots: [
      {
        id: 'tuxtepec',
        title: 'Plan de Tuxtepec',
        date: 'Enero de 1876',
        body: 'Proclama rebelde lanzada en Tuxtepec, Oaxaca. Díaz desconoció al gobierno de Lerdo de Tejada, prometiendo "sufragio efectivo, no reelección" y devolviendo la soberanía a los estados. Paradójicamente, gobernaría veinticinco años consecutivos.',
        context:
          'El lema surgió en un contexto de desgaste del liberalismo republicano tras la Reforma y la intervención francesa.',
      },
      {
        id: 'retrato-diaz',
        title: 'Retrato de Porfirio Díaz',
        date: 'c. 1876-1880',
        body: 'José de la Cruz Porfirio Díaz Mori (1830-1915), nacido en Oaxaca, militar de formación. Participó en la Guerra de Reforma y resistió la intervención francesa en Puebla. Su imagen seria y autoritaria se convirtió en símbolo del orden porfirista.',
        context:
          'La fotografía y el retrato oficial fueron herramientas clave de la propaganda del régimen.',
      },
      {
        id: 'tecoac',
        title: 'Batalla de Tecoac',
        date: 'Noviembre de 1876',
        body: 'Combate decisivo entre las fuerzas rebeldes de Díaz y el ejército federal cerca de Tecoac, Puebla. La victoria consolidó militarmente la rebelión y forzó la renuncia de Lerdo de Tejada el 28 de noviembre de 1876.',
        context:
          'La guerra de sucesión terminó con negociaciones: Díaz asumió la presidencia el 28 de noviembre de 1876.',
      },
    ],
  },
  {
    id: 'consolidacion',
    number: '02',
    title: 'Consolidación del régimen',
    period: '1877-1884',
    tagline: 'Poder, reelección y centralización',
    summary:
      'El primer gobierno de Díaz se vio interrumpido por la presidencia interina de Manuel González (1880-1884). Al regreso de Díaz, el régimen perfeccionó los mecanismos de control: reelecciones sucesivas, centralización del poder y una red de aliados políticos y militares.',
    hotspots: [
      {
        id: 'gonzalez',
        title: 'Manuel González',
        date: 'Presidente 1880-1884',
        body: 'General y colaborador cercano de Díaz que gobernó entre ambos periodos presidenciales de Díaz (1876-1880 y 1884-1911). Su gobierno continuó la modernización económica y enfrentó las primeras crisis financieras.',
        context:
          'Su presidencia interina permitió a Díaz cumplir formalmente con el principio de no reelección inmediata, aunque volvería al poder en 1884.',
      },
      {
        id: 'reeleccion',
        title: 'La máquina reelectoral',
        date: '1884-1910',
        body: 'Díaz fue reelecto en 1884, 1888, 1892, 1896, 1900, 1904 y 1910. El sistema electoral fue diseñado para garantizar su permanencia: control del Congreso, de los gobernadores estatales y de la prensa oficialista.',
        context:
          'La frase "sufragio efectivo, no reelección" se convirtió en una de las mayores contradicciones del periodo.',
      },
      {
        id: 'centralizacion',
        title: 'Centralización del poder',
        date: 'Década de 1880',
        body: 'Se fortaleció el poder federal sobre los estados. Los gobernadores pasaron a ser designados o controlados desde la capital, se reorganizó el ejército y se redujo la autonomía municipal.',
        context:
          'La estabilidad política lograda fue una de las justificaciones del régimen, aunque a costa del federalismo.',
      },
    ],
  },
  {
    id: 'modernizacion',
    number: '03',
    title: 'Modernización y progreso',
    period: '1876-1911',
    tagline: 'Ferrocarriles, industria e inversión extranjera',
    summary:
      'El Porfiriato trajo una transformación material sin precedentes: la red ferroviaria pasó de unos 650 km en 1876 a más de 19,000 km en 1911. La minería, el petróleo, la industria textil y la inversión extranjera impulsaron el crecimiento económico, concentrado en pocas manos.',
    hotspots: [
      {
        id: 'ferrocarril',
        title: 'El ferrocarril',
        date: '1876-1911',
        body: 'Las líneas férreas conectaron la Ciudad de México con los puertos de Veracruz y Acapulco, y con el norte minero. El Ferrocarril Central y el Ferrocarril Nacional transformaron el comercio, la migración y la vida cotidiana.',
        context:
          'Gran parte de las concesiones ferroviarias quedaron en manos de capitalistas extranjeros, principalmente estadounidenses.',
      },
      {
        id: 'inversion',
        title: 'Inversión extranjera',
        date: 'Décadas de 1880-1910',
        body: 'Compañías estadounidenses, británicas y francesas invirtieron en ferrocarriles, minería (Cananea, Nacozari), petróleo, agricultura e industria. México se convirtió en uno de los principales destinos de capital extranjero de América Latina.',
        context:
          'La inversión impulsó la modernización pero también generó dependencias económicas y tensiones laborales en los enclaves industriales.',
      },
      {
        id: 'servicios',
        title: 'Servicios urbanos',
        date: 'Finales del siglo XIX',
        body: 'La Ciudad de México se transformó: alumbrado público, tranvías, drenaje, telégrafos y teléfonos. Paseo de la Reforma, inaugurado en 1897-1903, se convirtió en el gran bulevar de la ciudad porfiriana.',
        context:
          'El orden y el progreso se exhibían en la arquitectura, el alumbrado y el ordenamiento urbano de las grandes ciudades.',
      },
    ],
  },
  {
    id: 'economia',
    number: '04',
    title: 'Economía y desigualdad social',
    period: '1876-1911',
    tagline: 'Prosperidad para unos, pobreza para muchos',
    summary:
      'Mientras el país crecía económicamente, la riqueza se concentraba en hacendados, inversionistas extranjeros y una pequeña élite. La población rural, mayoritaria, vivía en condiciones de servidumbre de facto en las haciendas. Los trabajadores urbanos y mineros enfrentaban jornadas extenuantes y bajos salarios.',
    hotspots: [
      {
        id: 'haciendas',
        title: 'Las haciendas',
        date: 'Siglo XIX',
        body: 'Las grandes propiedades rurales concentraban la tierra y el poder local. Los trabajadores —llamados "peones" o "gente de la hacienda"— vivían en condiciones precarias, con pagos en especie y una dependencia casi total del patrón.',
        context:
          'La Ley Lerdo de Tejada (1863) y las leyes de deslinde impulsaron la concentración de la tierra en pocas manos.',
      },
      {
        id: 'condiciones',
        title: 'Condiciones laborales',
        date: 'c. 1900',
        body: 'Jornadas de 10-14 horas, salarios de subsistencia y ausencia de seguridad social. En las minas de Cananea y Nacozari, los trabajadores eran en su mayoría chinos y mexicanos en condiciones de semi-esclavitud.',
        context:
          'La huelga de Cananea (1906) y la de Río Blanco (1907) fueron la respuesta organizada a estas condiciones.',
      },
      {
        id: 'desigualdad',
        title: 'La desigualdad',
        date: 'c. 1910',
        body: 'La élite porfirista celebraba los "logros del orden y el progreso", mientras la mayoría de la población —campesinos, obreros y pueblo originario— no participaba de los beneficios del crecimiento económico.',
        context:
          'La brecha entre la modernidad exhibida y la realidad social fue una de las causas profundas de la Revolución.',
      },
    ],
  },
  {
    id: 'cultura',
    number: '05',
    title: 'Cultura, arquitectura y sociedad',
    period: '1876-1911',
    tagline: 'Europa llega a México',
    summary:
      'El Porfiriato fue la era del afrancesamiento: arquitectura ecléctica, moda europea, música, literatura y ciencia. La Ciudad de México y las capitales estatales adoptaron estilos neoclásicos, art nouveau y eclécticos. La educación se expandió, aunque con desigual acceso.',
    hotspots: [
      {
        id: 'arquitectura',
        title: 'Arquitectura porfiriana',
        date: '1880-1910',
        body: 'Edificios como el Palacio de Bellas Artes (proyecto original de Adamo Boari), el Teatro Degollado, la estación de ferrocarril de Aguascalientes o las avenidas de la Ciudad de México reflejaron el eclecticismo y la admiración por Europa.',
        context:
          'La arquitectura era una forma de legitimar el régimen: modernidad, orden y progreso hechos piedra.',
      },
      {
        id: 'ciencia',
        title: 'Ciencia y educación',
        date: 'Finales del siglo XIX',
        body: 'Se crearon instituciones como la Escuela Nacional Preparatoria, el Museo Nacional de Historia y se impulsó la investigación científica. Intelectuales como Gabino Barreda y Justo Sierra fueron figuras del régimen cultural.',
        context:
          'El positivismo fue la filosofía oficial del Estado porfirista, guiada por el lema "orden y progreso".',
      },
      {
        id: 'vida-cotidiana',
        title: 'Vida cotidiana',
        date: 'c. 1900',
        body: 'La élite adoptó modas parisinas, bebía en cafés, asistía al teatro y al hipódromo. La clase media creció con empleados, comerciantes y profesionales. El pueblo mantuvo tradiciones populares, fiestas patronales y cultura indígena.',
        context:
          'El contraste entre la vida de la élite y la del pueblo fue parte de la riqueza cultural del periodo.',
      },
    ],
  },
  {
    id: 'oposicion',
    number: '06',
    title: 'Oposición y movimientos sociales',
    period: '1900-1910',
    tagline: 'La resistencia al autoritarismo',
    summary:
      'A pesar del control del régimen, surgieron voces disidentes: el movimiento liberal de los hermanos Flores Magón, las huelgas obreras de Cananea y Río Blanco, y el movimiento antirreeleccionista de Francisco I. Madero. La represión fue la respuesta habitual del Estado.',
    hotspots: [
      {
        id: 'cananea',
        title: 'Huelga de Cananea',
        date: '1-8 de junio de 1906',
        body: 'Mineros de la compañía Cananea Consolidated Copper Company, en Sonora, se declararon en huelga exigiendo jornada de 8 horas, salarios dignos y fin de la discriminación contra trabajadores mexicanos. El gobernador Rafael Izábal autorizó a las tropas federales a reprimir la huelga, con saldo de muertos.',
        context:
          'Fue la primera gran huelga obrera del Porfiriato y una muestra del descontento contra el capital extranjero.',
      },
      {
        id: 'rio-blanco',
        title: 'Huelga de Río Blanco',
        date: '7 de enero de 1907',
        body: 'Obreros de las fábricas textiles de Río Blanco, Veracruz, se declararon en huelga contra las condiciones laborales. Las tropas federales, enviadas por el general Juan de la Barrera, masacraron a los trabajadores que se entregaban pacíficamente.',
        context:
          'El episodio demostró la brutalidad del régimen ante cualquier disidencia organizada.',
      },
      {
        id: 'magon',
        title: 'Los hermanos Flores Magón',
        date: '1900-1910',
        body: 'Ricardo, Enrique y Jesús Flores Magón encabezaron el Partido Liberal Mexicano desde el exilio en Estados Unidos. Su periódico Regeneración denunció la dictadura porfirista y propagó ideas de reforma agraria y derechos laborales.',
        context:
          'Su movimiento inspiró a generaciones de opositores y contribuyó al clima que hizo posible la Revolución.',
      },
    ],
  },
  {
    id: 'revolucion',
    number: '07',
    title: 'La Revolución y el fin del Porfiriato',
    period: '1910-1911',
    tagline: 'El fin de una era',
    summary:
      'En 1910, Francisco I. Madero lanzó el Plan de San Luis, desconoció la reelección de Díaz y convocó a las armas. La Revolución Mexicana estalló. Díaz firmó los Tratados de Ciudad Juárez en mayo de 1911 y renunció a la presidencia, cerrando 35 años de Porfiriato.',
    hotspots: [
      {
        id: 'madero',
        title: 'Francisco I. Madero',
        date: '1873-1913',
        body: 'Hijo de una familia acaudalada de Coahuila. En 1908 publicó "La sucesión presidencial en 1910", señalando la necesidad de democratizar el país. Candidato presidencial en 1910, fue encarcelado por Díaz. Desde el exilio lanzó el Plan de San Luis (6 de octubre de 1910).',
        context:
          'Su lema fue "Sufragio efectivo, no reelección" —el mismo que Díaz había prometido en 1876.',
      },
      {
        id: 'plan-san-luis',
        title: 'Plan de San Luis Potosí',
        date: '6 de octubre de 1910',
        body: 'Madero desconoció la reelección de Díaz y convocó al pueblo a tomar las armas el 20 de noviembre de 1910. El plan marcó el inicio formal de la Revolución Mexicana.',
        context:
          'El movimiento armado se extendió rápidamente por el norte y el sur del país.',
      },
      {
        id: 'ciudad-juarez',
        title: 'Tratados de Ciudad Juárez',
        date: '21 de mayo de 1911',
        body: 'Firmados entre el gobierno de Díaz y los revolucionarios de Pascual Orozco y Francisco Villa, pusieron fin a las hostilidades. Díaz renunció el 25 de mayo de 1911 y partió al exilio en Francia.',
        context:
          'El fin del Porfiriato no significó el fin de la Revolución: el conflicto continuaría hasta 1917 y más allá.',
      },
    ],
  },
]

export const lobbyInfo = {
  title: 'Vestíbulo del Museo',
  body: 'Bienvenido al Museo Virtual del Porfiriato. Recorrerá siete salas que abordan el periodo 1876-1911: su ascenso al poder, la modernización económica, la desigualdad social, la resistencia y el fin del régimen. Utilice WASD o las flechas para moverse, arrastre el mouse para mirar, y haga clic en los puntos dorados para obtener información histórica.',
}
