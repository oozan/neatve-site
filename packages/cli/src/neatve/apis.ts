export type NeatveApi = {
  name: string;
  type: string;
  auth: string;
  endpoint: string;
  bestFor: string;
  href: string;
};

export const neatveApis: NeatveApi[] = [
  {
    "name": "PokeAPI",
    "type": "Games and education",
    "auth": "No key",
    "endpoint": "https://pokeapi.co/api/v2/pokemon/pikachu",
    "bestFor": "Pokémon data, sprites, abilities, moves, and beginner-friendly demos.",
    "href": "https://pokeapi.co/docs/v2"
  },
  {
    "name": "Open-Meteo Forecast",
    "type": "Weather",
    "auth": "No key",
    "endpoint": "https://api.open-meteo.com/v1/forecast?latitude=60.17&longitude=24.94&current=temperature_2m",
    "bestFor": "Current weather, forecasts, hourly data, and climate-backed product experiments.",
    "href": "https://open-meteo.com/en/docs"
  },
  {
    "name": "Open-Meteo Geocoding",
    "type": "Geocoding",
    "auth": "No key",
    "endpoint": "https://geocoding-api.open-meteo.com/v1/search?name=Helsinki",
    "bestFor": "City search, coordinates, timezone lookup, and weather app onboarding.",
    "href": "https://open-meteo.com/en/docs/geocoding-api"
  },
  {
    "name": "National Weather Service",
    "type": "Weather",
    "auth": "No key",
    "endpoint": "https://api.weather.gov/gridpoints/MPX/107,71/forecast",
    "bestFor": "United States forecasts, alerts, stations, and public weather data.",
    "href": "https://www.weather.gov/documentation/services-web-api"
  },
  {
    "name": "MET Norway Locationforecast",
    "type": "Weather",
    "auth": "No key",
    "endpoint": "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=60.17&lon=24.94",
    "bestFor": "Nordic-quality weather forecasts and location-based climate interfaces.",
    "href": "https://api.met.no/weatherapi/locationforecast/2.0/documentation"
  },
  {
    "name": "Sunrise-Sunset",
    "type": "Astronomy",
    "auth": "No key",
    "endpoint": "https://api.sunrise-sunset.org/json?lat=60.17&lng=24.94",
    "bestFor": "Daylight times, golden-hour tools, travel widgets, and calendar demos.",
    "href": "https://sunrise-sunset.org/api"
  },
  {
    "name": "NASA APOD",
    "type": "Space data",
    "auth": "Free key or DEMO_KEY",
    "endpoint": "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY",
    "bestFor": "Astronomy picture content, education cards, and daily inspiration surfaces.",
    "href": "https://api.nasa.gov/"
  },
  {
    "name": "NASA Mars Rover Photos",
    "type": "Space data",
    "auth": "Free key or DEMO_KEY",
    "endpoint": "https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=1000&api_key=DEMO_KEY",
    "bestFor": "Mars rover photo galleries, STEM demos, and exploration timelines.",
    "href": "https://api.nasa.gov/"
  },
  {
    "name": "NASA DONKI",
    "type": "Space weather",
    "auth": "Free key or DEMO_KEY",
    "endpoint": "https://api.nasa.gov/DONKI/FLR?api_key=DEMO_KEY",
    "bestFor": "Solar flare, geomagnetic storm, and space weather monitoring demos.",
    "href": "https://api.nasa.gov/"
  },
  {
    "name": "NASA Exoplanet Archive",
    "type": "Space data",
    "auth": "No key",
    "endpoint": "https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+top+5+pl_name+from+ps&format=json",
    "bestFor": "Exoplanet catalogs, astronomy dashboards, and science education products.",
    "href": "https://exoplanetarchive.ipac.caltech.edu/docs/program_interfaces.html"
  },
  {
    "name": "Open Library",
    "type": "Books",
    "auth": "No key",
    "endpoint": "https://openlibrary.org/search.json?q=clean+code",
    "bestFor": "Book search, authors, covers, subjects, ISBN lookup, and reading tools.",
    "href": "https://openlibrary.org/developers/api"
  },
  {
    "name": "Gutendex",
    "type": "Books",
    "auth": "No key",
    "endpoint": "https://gutendex.com/books?search=sherlock",
    "bestFor": "Project Gutenberg book search, public-domain reading apps, and text demos.",
    "href": "https://gutendex.com/"
  },
  {
    "name": "Google Books",
    "type": "Books",
    "auth": "No key for public data",
    "endpoint": "https://www.googleapis.com/books/v1/volumes?q=typescript",
    "bestFor": "Book metadata, previews, authors, categories, and library-like interfaces.",
    "href": "https://developers.google.com/books/docs/v1/using"
  },
  {
    "name": "Datamuse",
    "type": "Language",
    "auth": "No key",
    "endpoint": "https://api.datamuse.com/words?ml=fast",
    "bestFor": "Synonyms, rhymes, word suggestions, writing tools, and search helpers.",
    "href": "https://www.datamuse.com/api/"
  },
  {
    "name": "Free Dictionary API",
    "type": "Language",
    "auth": "No key",
    "endpoint": "https://api.dictionaryapi.dev/api/v2/entries/en/hello",
    "bestFor": "Dictionary definitions, phonetics, examples, and language-learning demos.",
    "href": "https://dictionaryapi.dev/"
  },
  {
    "name": "Wikimedia REST API",
    "type": "Knowledge",
    "auth": "No key",
    "endpoint": "https://en.wikipedia.org/api/rest_v1/page/summary/Neat",
    "bestFor": "Wikipedia summaries, article previews, and quick knowledge cards.",
    "href": "https://api.wikimedia.org/wiki/REST_API"
  },
  {
    "name": "MediaWiki Action API",
    "type": "Knowledge",
    "auth": "No key",
    "endpoint": "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=software&format=json",
    "bestFor": "Wiki search, metadata, revisions, and knowledge-base tooling.",
    "href": "https://www.mediawiki.org/wiki/API:Main_page"
  },
  {
    "name": "Wikidata Query Service",
    "type": "Knowledge graph",
    "auth": "No key",
    "endpoint": "https://query.wikidata.org/sparql",
    "bestFor": "Structured linked data, entity search, facts, and knowledge graphs.",
    "href": "https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service"
  },
  {
    "name": "World Bank API",
    "type": "Public indicators",
    "auth": "No key",
    "endpoint": "https://api.worldbank.org/v2/country/FI/indicator/SP.POP.TOTL?format=json",
    "bestFor": "Economic, population, country, and development indicator dashboards.",
    "href": "https://datahelpdesk.worldbank.org/knowledgebase/topics/125589-developer-information"
  },
  {
    "name": "Eurostat API",
    "type": "Public indicators",
    "auth": "No key",
    "endpoint": "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_pjan?geo=FI&time=2024",
    "bestFor": "European statistics, population, economy, energy, and regional data.",
    "href": "https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access"
  },
  {
    "name": "U.S. Census API",
    "type": "Public indicators",
    "auth": "Free key recommended",
    "endpoint": "https://api.census.gov/data/2022/acs/acs5?get=NAME,B01001_001E&for=state:*",
    "bestFor": "U.S. demographics, geography, housing, and economic data products.",
    "href": "https://www.census.gov/data/developers.html"
  },
  {
    "name": "U.S. Treasury Fiscal Data",
    "type": "Finance data",
    "auth": "No key",
    "endpoint": "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/od/rates_of_exchange",
    "bestFor": "Treasury datasets, debt, spending, exchange rates, and public finance tools.",
    "href": "https://fiscaldata.treasury.gov/api-documentation/"
  },
  {
    "name": "SEC EDGAR API",
    "type": "Company filings",
    "auth": "No key",
    "endpoint": "https://data.sec.gov/submissions/CIK0000320193.json",
    "bestFor": "Public company filings, issuer profiles, and investor research workflows.",
    "href": "https://www.sec.gov/search-filings/edgar-application-programming-interfaces"
  },
  {
    "name": "FRED API",
    "type": "Economic data",
    "auth": "Free key",
    "endpoint": "https://api.stlouisfed.org/fred/series?series_id=GDP&api_key=YOUR_KEY&file_type=json",
    "bestFor": "Macroeconomic series, charts, dashboards, and research notebooks.",
    "href": "https://fred.stlouisfed.org/docs/api/fred/"
  },
  {
    "name": "BLS Public Data",
    "type": "Labor data",
    "auth": "No key for basic usage",
    "endpoint": "https://api.bls.gov/publicAPI/v2/timeseries/data/CUUR0000SA0",
    "bestFor": "Inflation, labor, employment, wage, and price index dashboards.",
    "href": "https://www.bls.gov/developers/"
  },
  {
    "name": "Data.gov CKAN",
    "type": "Open data",
    "auth": "No key",
    "endpoint": "https://catalog.data.gov/api/3/action/package_search?q=climate",
    "bestFor": "U.S. open data search, dataset discovery, and public resource catalogs.",
    "href": "https://catalog.data.gov/api/3"
  },
  {
    "name": "GOV.UK Content API",
    "type": "Government content",
    "auth": "No key",
    "endpoint": "https://www.gov.uk/api/content",
    "bestFor": "UK government content, services, guides, and publishing metadata.",
    "href": "https://docs.publishing.service.gov.uk/apis/content-api.html"
  },
  {
    "name": "UK Police API",
    "type": "Public safety",
    "auth": "No key",
    "endpoint": "https://data.police.uk/api/forces",
    "bestFor": "UK police forces, neighborhoods, street-level crime, and public safety maps.",
    "href": "https://data.police.uk/docs/"
  },
  {
    "name": "OpenFEMA API",
    "type": "Emergency data",
    "auth": "No key",
    "endpoint": "https://www.fema.gov/openfema-data-page/fema-web-disaster-declarations-v1",
    "bestFor": "Disaster declarations, FEMA datasets, resilience tools, and civic dashboards.",
    "href": "https://www.fema.gov/about/openfema/api"
  },
  {
    "name": "openFDA",
    "type": "Public health data",
    "auth": "No key for low volume",
    "endpoint": "https://api.fda.gov/drug/label.json?limit=1",
    "bestFor": "FDA labels, recalls, adverse events, and regulated public datasets.",
    "href": "https://open.fda.gov/apis/"
  },
  {
    "name": "USDA FoodData Central",
    "type": "Food data",
    "auth": "Free key",
    "endpoint": "https://api.nal.usda.gov/fdc/v1/foods/search?query=banana&api_key=DEMO_KEY",
    "bestFor": "Nutrition facts, food search, recipe helpers, and grocery prototypes.",
    "href": "https://fdc.nal.usda.gov/api-guide.html"
  },
  {
    "name": "Open Food Facts",
    "type": "Food data",
    "auth": "No key",
    "endpoint": "https://world.openfoodfacts.org/api/v2/product/737628064502.json",
    "bestFor": "Product barcodes, ingredients, nutrition, allergens, and food transparency.",
    "href": "https://openfoodfacts.github.io/openfoodfacts-server/api/"
  },
  {
    "name": "REST Countries",
    "type": "Country data",
    "auth": "Free public access",
    "endpoint": "https://restcountries.com/v3.1/name/finland",
    "bestFor": "Country profiles, flags, currencies, languages, and region filters.",
    "href": "https://restcountries.com/"
  },
  {
    "name": "Nager.Date",
    "type": "Calendar data",
    "auth": "No key",
    "endpoint": "https://date.nager.at/api/v3/PublicHolidays/2026/FI",
    "bestFor": "Public holidays, long-weekend tools, calendars, and regional planning.",
    "href": "https://date.nager.at/Api"
  },
  {
    "name": "Zippopotam.us",
    "type": "Location data",
    "auth": "No key",
    "endpoint": "https://api.zippopotam.us/us/90210",
    "bestFor": "Postal-code lookup, address forms, city suggestions, and location demos.",
    "href": "https://www.zippopotam.us/"
  },
  {
    "name": "GeoNames",
    "type": "Location data",
    "auth": "Free username",
    "endpoint": "http://api.geonames.org/searchJSON?q=helsinki&maxRows=5&username=demo",
    "bestFor": "Places, postal codes, timezones, geocoding, and geographic search tools.",
    "href": "https://www.geonames.org/export/web-services.html"
  },
  {
    "name": "OpenStreetMap Nominatim",
    "type": "Geocoding",
    "auth": "No key with usage policy",
    "endpoint": "https://nominatim.openstreetmap.org/search?q=Helsinki&format=json",
    "bestFor": "Geocoding, reverse geocoding, address lookup, and map prototypes.",
    "href": "https://nominatim.org/release-docs/latest/api/Overview/"
  },
  {
    "name": "Overpass API",
    "type": "Map data",
    "auth": "No key",
    "endpoint": "https://overpass-api.de/api/interpreter",
    "bestFor": "OpenStreetMap queries, POI search, geospatial dashboards, and map layers.",
    "href": "https://wiki.openstreetmap.org/wiki/Overpass_API"
  },
  {
    "name": "OpenTopoData",
    "type": "Elevation data",
    "auth": "No key",
    "endpoint": "https://api.opentopodata.org/v1/test-dataset?locations=60.17,24.94",
    "bestFor": "Elevation lookup, hiking tools, terrain demos, and map enrichments.",
    "href": "https://www.opentopodata.org/api/"
  },
  {
    "name": "OpenAQ",
    "type": "Air quality",
    "auth": "Free key",
    "endpoint": "https://api.openaq.org/v3/locations",
    "bestFor": "Air quality locations, measurements, sensors, and environment dashboards.",
    "href": "https://docs.openaq.org/"
  },
  {
    "name": "GBIF",
    "type": "Biodiversity",
    "auth": "No key",
    "endpoint": "https://api.gbif.org/v1/species/search?q=lynx",
    "bestFor": "Species, biodiversity occurrences, taxonomy, and nature education products.",
    "href": "https://techdocs.gbif.org/en/openapi/"
  },
  {
    "name": "iNaturalist",
    "type": "Biodiversity",
    "auth": "No key",
    "endpoint": "https://api.inaturalist.org/v1/taxa?q=fox",
    "bestFor": "Nature observations, species lookup, community science, and wildlife apps.",
    "href": "https://api.inaturalist.org/v1/docs/"
  },
  {
    "name": "eBird API",
    "type": "Biodiversity",
    "auth": "Free key",
    "endpoint": "https://api.ebird.org/v2/data/obs/FI/recent",
    "bestFor": "Bird observations, hotspot lists, regional sightings, and nature tracking.",
    "href": "https://documenter.getpostman.com/view/664302/S1ENwy59"
  },
  {
    "name": "xeno-canto",
    "type": "Biodiversity",
    "auth": "No key",
    "endpoint": "https://xeno-canto.org/api/2/recordings?query=cnt:finland",
    "bestFor": "Bird sound recordings, nature sound search, and audio education.",
    "href": "https://xeno-canto.org/explore/api"
  },
  {
    "name": "Dog CEO",
    "type": "Animals",
    "auth": "No key",
    "endpoint": "https://dog.ceo/api/breeds/image/random",
    "bestFor": "Dog images, breed demos, playful onboarding, and placeholder content.",
    "href": "https://dog.ceo/dog-api/"
  },
  {
    "name": "Cat Facts API",
    "type": "Animals",
    "auth": "No key",
    "endpoint": "https://catfact.ninja/fact",
    "bestFor": "Cat facts, tiny widgets, beginner fetch demos, and playful copy blocks.",
    "href": "https://catfact.ninja/"
  },
  {
    "name": "TheCatAPI",
    "type": "Animals",
    "auth": "Free key",
    "endpoint": "https://api.thecatapi.com/v1/images/search",
    "bestFor": "Cat images, breeds, favorites, votes, and animal-focused demos.",
    "href": "https://thecatapi.com/"
  },
  {
    "name": "TheDogAPI",
    "type": "Animals",
    "auth": "Free key",
    "endpoint": "https://api.thedogapi.com/v1/images/search",
    "bestFor": "Dog images, breed metadata, pet interfaces, and demo galleries.",
    "href": "https://thedogapi.com/"
  },
  {
    "name": "Random Fox",
    "type": "Animals",
    "auth": "No key",
    "endpoint": "https://randomfox.ca/floof/",
    "bestFor": "Random fox images, lightweight cards, and fun visual placeholders.",
    "href": "https://randomfox.ca/floof/"
  },
  {
    "name": "Shibe Online",
    "type": "Animals",
    "auth": "No key",
    "endpoint": "https://shibe.online/api/shibes?count=1",
    "bestFor": "Shiba, cat, and bird image placeholders for playful prototypes.",
    "href": "https://shibe.online/"
  },
  {
    "name": "Rick and Morty API",
    "type": "Entertainment",
    "auth": "No key",
    "endpoint": "https://rickandmortyapi.com/api/character/1",
    "bestFor": "Characters, episodes, locations, and fan-data interface demos.",
    "href": "https://rickandmortyapi.com/documentation"
  },
  {
    "name": "D&D 5e API",
    "type": "Games",
    "auth": "No key",
    "endpoint": "https://www.dnd5eapi.co/api/spells/fireball",
    "bestFor": "Role-playing game rules, spells, classes, monsters, and game tools.",
    "href": "https://www.dnd5eapi.co/docs/"
  },
  {
    "name": "Open Trivia DB",
    "type": "Games",
    "auth": "No key",
    "endpoint": "https://opentdb.com/api.php?amount=10",
    "bestFor": "Trivia questions, quizzes, onboarding games, and knowledge challenges.",
    "href": "https://opentdb.com/api_config.php"
  },
  {
    "name": "Jikan",
    "type": "Anime",
    "auth": "No key",
    "endpoint": "https://api.jikan.moe/v4/anime?q=naruto",
    "bestFor": "Anime search, characters, seasons, recommendations, and fan dashboards.",
    "href": "https://docs.api.jikan.moe/"
  },
  {
    "name": "AniList GraphQL",
    "type": "Anime",
    "auth": "No key for public data",
    "endpoint": "https://graphql.anilist.co",
    "bestFor": "Anime and manga GraphQL search, lists, rankings, and media products.",
    "href": "https://docs.anilist.co/"
  },
  {
    "name": "Amiibo API",
    "type": "Games",
    "auth": "No key",
    "endpoint": "https://www.amiiboapi.com/api/amiibo/?name=mario",
    "bestFor": "Nintendo Amiibo figures, game collectibles, and searchable catalogs.",
    "href": "https://amiiboapi.com/docs/"
  },
  {
    "name": "Digimon API",
    "type": "Games",
    "auth": "No key",
    "endpoint": "https://digi-api.com/api/v1/digimon/1",
    "bestFor": "Digimon characters, attributes, levels, images, and fandom tools.",
    "href": "https://digi-api.com/"
  },
  {
    "name": "CheapShark",
    "type": "Games",
    "auth": "No key",
    "endpoint": "https://www.cheapshark.com/api/1.0/deals?storeID=1&upperPrice=15",
    "bestFor": "PC game deals, store pricing, deal alerts, and gaming dashboards.",
    "href": "https://apidocs.cheapshark.com/"
  },
  {
    "name": "BoardGameGeek XML API",
    "type": "Games",
    "auth": "No key",
    "endpoint": "https://boardgamegeek.com/xmlapi2/search?query=catan",
    "bestFor": "Board game search, collection tools, ratings, and tabletop catalogs.",
    "href": "https://boardgamegeek.com/wiki/page/BGG_XML_API2"
  },
  {
    "name": "RAWG",
    "type": "Games",
    "auth": "Free key",
    "endpoint": "https://api.rawg.io/api/games?key=YOUR_KEY",
    "bestFor": "Video game metadata, screenshots, ratings, platforms, and game libraries.",
    "href": "https://rawg.io/apidocs"
  },
  {
    "name": "TVMaze",
    "type": "TV data",
    "auth": "No key",
    "endpoint": "https://api.tvmaze.com/search/shows?q=office",
    "bestFor": "TV shows, episodes, cast search, schedules, and media discovery.",
    "href": "https://www.tvmaze.com/api"
  },
  {
    "name": "Studio Ghibli API",
    "type": "Film data",
    "auth": "No key",
    "endpoint": "https://ghibliapi.vercel.app/films",
    "bestFor": "Studio Ghibli films, characters, locations, and animation fan demos.",
    "href": "https://ghibliapi.vercel.app/"
  },
  {
    "name": "SWAPI.tech",
    "type": "Film data",
    "auth": "No key",
    "endpoint": "https://www.swapi.tech/api/people/1",
    "bestFor": "Star Wars people, planets, films, vehicles, and fan catalog demos.",
    "href": "https://www.swapi.tech/documentation"
  },
  {
    "name": "Where The ISS At",
    "type": "Space data",
    "auth": "No key",
    "endpoint": "https://api.wheretheiss.at/v1/satellites/25544",
    "bestFor": "ISS location tracking, live maps, orbital demos, and space widgets.",
    "href": "https://wheretheiss.at/w/developer"
  },
  {
    "name": "Hacker News Firebase",
    "type": "Developer news",
    "auth": "No key",
    "endpoint": "https://hacker-news.firebaseio.com/v0/topstories.json",
    "bestFor": "Tech news feeds, story ranking, comments, and community dashboards.",
    "href": "https://github.com/HackerNews/API"
  },
  {
    "name": "Stack Exchange API",
    "type": "Developer data",
    "auth": "No key for basic usage",
    "endpoint": "https://api.stackexchange.com/2.3/questions?order=desc&sort=activity&site=stackoverflow",
    "bestFor": "Questions, answers, tags, reputation, and developer knowledge tools.",
    "href": "https://api.stackexchange.com/docs"
  },
  {
    "name": "GitHub REST API",
    "type": "Developer data",
    "auth": "No key for low-volume public data",
    "endpoint": "https://api.github.com/repos/vercel/next.js",
    "bestFor": "Repository metadata, issues, releases, contributors, and developer tooling.",
    "href": "https://docs.github.com/en/rest"
  },
  {
    "name": "GitLab REST API",
    "type": "Developer data",
    "auth": "No key for public data",
    "endpoint": "https://gitlab.com/api/v4/projects/gitlab-org%2Fgitlab",
    "bestFor": "Public projects, issues, merge requests, users, and dev dashboards.",
    "href": "https://docs.gitlab.com/api/rest/"
  },
  {
    "name": "npm Registry API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://registry.npmjs.org/next",
    "bestFor": "Package metadata, versions, downloads, dependency tools, and release checks.",
    "href": "https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md"
  },
  {
    "name": "PyPI JSON API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://pypi.org/pypi/requests/json",
    "bestFor": "Python package metadata, versions, releases, and dependency dashboards.",
    "href": "https://docs.pypi.org/api/json/"
  },
  {
    "name": "crates.io API",
    "type": "Package data",
    "auth": "No key for public data",
    "endpoint": "https://crates.io/api/v1/crates/serde",
    "bestFor": "Rust package metadata, versions, downloads, and ecosystem tools.",
    "href": "https://crates.io/data-access"
  },
  {
    "name": "RubyGems API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://rubygems.org/api/v1/gems/rails.json",
    "bestFor": "Ruby gem metadata, versions, dependencies, and release monitoring.",
    "href": "https://guides.rubygems.org/rubygems-org-api/"
  },
  {
    "name": "Packagist API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://packagist.org/packages/laravel/framework.json",
    "bestFor": "PHP Composer package metadata, downloads, versions, and dependency tooling.",
    "href": "https://packagist.org/apidoc"
  },
  {
    "name": "jsDelivr Data API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://data.jsdelivr.com/v1/package/npm/react",
    "bestFor": "CDN package metadata, versions, file lists, and frontend tooling.",
    "href": "https://www.jsdelivr.com/docs/data.jsdelivr.com"
  },
  {
    "name": "Docker Hub API",
    "type": "Package data",
    "auth": "No key for public data",
    "endpoint": "https://hub.docker.com/v2/repositories/library/node/tags",
    "bestFor": "Container image tags, repository metadata, and deployment tooling.",
    "href": "https://docs.docker.com/reference/api/hub/latest/"
  },
  {
    "name": "Libraries.io",
    "type": "Package data",
    "auth": "Free key",
    "endpoint": "https://libraries.io/api/search?q=react&api_key=YOUR_KEY",
    "bestFor": "Open-source dependency metadata, repository stats, and package discovery.",
    "href": "https://libraries.io/api"
  },
  {
    "name": "JSONPlaceholder",
    "type": "Testing",
    "auth": "No key",
    "endpoint": "https://jsonplaceholder.typicode.com/posts/1",
    "bestFor": "Fake posts, users, todos, comments, and quick frontend fetch demos.",
    "href": "https://jsonplaceholder.typicode.com/"
  },
  {
    "name": "httpbin",
    "type": "Testing",
    "auth": "No key",
    "endpoint": "https://httpbin.org/get",
    "bestFor": "HTTP request testing, headers, auth flows, redirects, and debugging.",
    "href": "https://httpbin.org/"
  },
  {
    "name": "Postman Echo",
    "type": "Testing",
    "auth": "No key",
    "endpoint": "https://postman-echo.com/get?foo=bar",
    "bestFor": "API request testing, echo responses, headers, and integration demos.",
    "href": "https://learning.postman.com/docs/developer/echo-api/"
  },
  {
    "name": "ReqRes",
    "type": "Testing",
    "auth": "Free public access",
    "endpoint": "https://reqres.in/api/users?page=2",
    "bestFor": "Mock users, login flows, pagination, and UI state prototyping.",
    "href": "https://reqres.in/"
  },
  {
    "name": "Random User",
    "type": "Mock data",
    "auth": "No key",
    "endpoint": "https://randomuser.me/api/",
    "bestFor": "User profiles, avatars, addresses, and realistic seed data.",
    "href": "https://randomuser.me/documentation"
  },
  {
    "name": "Random Data API",
    "type": "Mock data",
    "auth": "No key",
    "endpoint": "https://random-data-api.com/api/v2/users",
    "bestFor": "Mock users, banks, appliances, addresses, and seeded demos.",
    "href": "https://random-data-api.com/documentation"
  },
  {
    "name": "Agify",
    "type": "Prediction demo",
    "auth": "No key for low volume",
    "endpoint": "https://api.agify.io?name=ozan",
    "bestFor": "Age prediction demos, playful onboarding, and tiny ML-like interfaces.",
    "href": "https://agify.io/"
  },
  {
    "name": "Genderize",
    "type": "Prediction demo",
    "auth": "No key for low volume",
    "endpoint": "https://api.genderize.io?name=alex",
    "bestFor": "Name-based prediction demos, forms, and playful data examples.",
    "href": "https://genderize.io/"
  },
  {
    "name": "Nationalize",
    "type": "Prediction demo",
    "auth": "No key for low volume",
    "endpoint": "https://api.nationalize.io?name=mika",
    "bestFor": "Name-origin prediction demos, country guesses, and playful onboarding.",
    "href": "https://nationalize.io/"
  },
  {
    "name": "Advice Slip",
    "type": "Fun",
    "auth": "No key",
    "endpoint": "https://api.adviceslip.com/advice",
    "bestFor": "Random advice cards, tiny motivational widgets, and demo content.",
    "href": "https://api.adviceslip.com/"
  },
  {
    "name": "Official Joke API",
    "type": "Fun",
    "auth": "No key",
    "endpoint": "https://official-joke-api.appspot.com/random_joke",
    "bestFor": "Random jokes, loading states, team tools, and playful UI demos.",
    "href": "https://github.com/15Dkatz/official_joke_api"
  },
  {
    "name": "icanhazdadjoke",
    "type": "Fun",
    "auth": "No key",
    "endpoint": "https://icanhazdadjoke.com/",
    "bestFor": "Dad jokes, Slack bot demos, playful empty states, and tiny widgets.",
    "href": "https://icanhazdadjoke.com/api"
  },
  {
    "name": "Chuck Norris Jokes",
    "type": "Fun",
    "auth": "No key",
    "endpoint": "https://api.chucknorris.io/jokes/random",
    "bestFor": "Random joke widgets, demo payloads, and humorous loading screens.",
    "href": "https://api.chucknorris.io/"
  },
  {
    "name": "ZenQuotes",
    "type": "Quotes",
    "auth": "Free public access",
    "endpoint": "https://zenquotes.io/api/random",
    "bestFor": "Quote cards, daily inspiration, writing prompts, and dashboard widgets.",
    "href": "https://docs.zenquotes.io/"
  },
  {
    "name": "Frankfurter",
    "type": "Exchange rates",
    "auth": "No key",
    "endpoint": "https://api.frankfurter.app/latest?from=EUR&to=USD",
    "bestFor": "Exchange rates, currency converters, invoice examples, and finance demos.",
    "href": "https://www.frankfurter.app/docs/"
  },
  {
    "name": "European Central Bank Data API",
    "type": "Exchange rates",
    "auth": "No key",
    "endpoint": "https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?lastNObservations=1",
    "bestFor": "Official exchange rates, macro data, and European finance dashboards.",
    "href": "https://data.ecb.europa.eu/help/api/overview"
  },
  {
    "name": "CoinGecko",
    "type": "Crypto market data",
    "auth": "Free demo tier",
    "endpoint": "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd",
    "bestFor": "Crypto prices, market data, coins, exchanges, and finance prototypes.",
    "href": "https://docs.coingecko.com/reference/introduction"
  },
  {
    "name": "CoinCap",
    "type": "Crypto market data",
    "auth": "Free tier",
    "endpoint": "https://api.coincap.io/v2/assets/bitcoin",
    "bestFor": "Crypto assets, markets, rates, exchanges, and real-time price examples.",
    "href": "https://docs.coincap.io/"
  },
  {
    "name": "Blockchain.com",
    "type": "Crypto market data",
    "auth": "No key for public endpoints",
    "endpoint": "https://blockchain.info/ticker",
    "bestFor": "Bitcoin ticker data, blockchain stats, and lightweight crypto widgets.",
    "href": "https://www.blockchain.com/explorer/api"
  },
  {
    "name": "mempool.space",
    "type": "Crypto network data",
    "auth": "No key",
    "endpoint": "https://mempool.space/api/v1/fees/recommended",
    "bestFor": "Bitcoin mempool fees, blocks, transactions, and network dashboards.",
    "href": "https://mempool.space/docs/api/rest"
  },
  {
    "name": "Binance Public API",
    "type": "Crypto market data",
    "auth": "No key for market data",
    "endpoint": "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT",
    "bestFor": "Exchange tickers, market prices, order books, and trading demos.",
    "href": "https://developers.binance.com/docs/binance-spot-api-docs/rest-api"
  },
  {
    "name": "Kraken Public API",
    "type": "Crypto market data",
    "auth": "No key for public data",
    "endpoint": "https://api.kraken.com/0/public/Ticker?pair=XBTUSD",
    "bestFor": "Crypto tickers, asset pairs, spreads, and market data dashboards.",
    "href": "https://docs.kraken.com/api/docs/rest-api/get-ticker-information/"
  },
  {
    "name": "Coinbase Exchange Rates",
    "type": "Finance data",
    "auth": "No key",
    "endpoint": "https://api.coinbase.com/v2/exchange-rates?currency=BTC",
    "bestFor": "Exchange rates, crypto conversion examples, and finance widgets.",
    "href": "https://docs.cdp.coinbase.com/coinbase-app/api-architecture"
  },
  {
    "name": "Art Institute of Chicago",
    "type": "Art and culture",
    "auth": "No key",
    "endpoint": "https://api.artic.edu/api/v1/artworks/search?q=monet",
    "bestFor": "Artwork search, museum collections, images, and culture experiences.",
    "href": "https://api.artic.edu/docs/"
  },
  {
    "name": "Metropolitan Museum of Art",
    "type": "Art and culture",
    "auth": "No key",
    "endpoint": "https://collectionapi.metmuseum.org/public/collection/v1/search?q=vangogh",
    "bestFor": "Museum collection search, artwork object IDs, culture apps, and art discovery.",
    "href": "https://metmuseum.github.io/"
  },
  {
    "name": "Library of Congress JSON API",
    "type": "Books and culture",
    "auth": "No key",
    "endpoint": "https://www.loc.gov/books/?fo=json&q=python",
    "bestFor": "Library records, public collections, search interfaces, and culture datasets.",
    "href": "https://www.loc.gov/apis/"
  },
  {
    "name": "OpenAlex Works",
    "type": "Research data",
    "auth": "No key for basic usage",
    "endpoint": "https://api.openalex.org/works?search=machine%20learning&per-page=1",
    "bestFor": "Scholarly works, authors, institutions, citations, and research discovery tools.",
    "href": "https://docs.openalex.org/"
  },
  {
    "name": "Crossref Works",
    "type": "Research data",
    "auth": "No key",
    "endpoint": "https://api.crossref.org/works?query=climate&rows=1",
    "bestFor": "DOI metadata, academic search, journals, publishers, and citation workflows.",
    "href": "https://api.crossref.org/swagger-ui/index.html"
  },
  {
    "name": "Semantic Scholar Search",
    "type": "Research data",
    "auth": "No key for basic usage",
    "endpoint": "https://api.semanticscholar.org/graph/v1/paper/search?query=machine%20learning&limit=1&fields=title,authors,year",
    "bestFor": "Paper search, author metadata, citation graphs, and research assistants.",
    "href": "https://api.semanticscholar.org/api-docs/"
  },
  {
    "name": "DOAJ Articles",
    "type": "Research data",
    "auth": "No key",
    "endpoint": "https://doaj.org/api/search/articles/climate?page=1&pageSize=1",
    "bestFor": "Open-access journal article search, academic catalogs, and content discovery.",
    "href": "https://doaj.org/api/v3/docs"
  },
  {
    "name": "PLOS Search",
    "type": "Research data",
    "auth": "No key",
    "endpoint": "https://api.plos.org/search?q=title:DNA&rows=1&wt=json",
    "bestFor": "PLOS articles, science search, metadata enrichment, and research demos.",
    "href": "https://api.plos.org/"
  },
  {
    "name": "PubChem PUG REST",
    "type": "Science data",
    "auth": "No key",
    "endpoint": "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/aspirin/JSON",
    "bestFor": "Chemical compounds, substances, assays, identifiers, and science education.",
    "href": "https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest"
  },
  {
    "name": "ClinicalTrials.gov v2",
    "type": "Health data",
    "auth": "No key",
    "endpoint": "https://clinicaltrials.gov/api/v2/studies?query.term=diabetes&pageSize=1",
    "bestFor": "Clinical trial search, study metadata, health research, and medical dashboards.",
    "href": "https://clinicaltrials.gov/data-api/about-api"
  },
  {
    "name": "USGS Earthquake GeoJSON",
    "type": "Earth data",
    "auth": "No key",
    "endpoint": "https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=5&orderby=time",
    "bestFor": "Recent earthquakes, GeoJSON maps, seismic alerts, and geospatial demos.",
    "href": "https://earthquake.usgs.gov/fdsnws/event/1/"
  },
  {
    "name": "USGS Water Services",
    "type": "Environment data",
    "auth": "No key",
    "endpoint": "https://waterservices.usgs.gov/nwis/iv/?format=json&sites=01646500&parameterCd=00060",
    "bestFor": "Water levels, flow data, station telemetry, and environmental dashboards.",
    "href": "https://waterservices.usgs.gov/"
  },
  {
    "name": "NOAA Tides and Currents",
    "type": "Ocean data",
    "auth": "No key",
    "endpoint": "https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=latest&station=9414290&product=water_level&datum=MLLW&time_zone=gmt&units=metric&format=json",
    "bestFor": "Tide gauges, water levels, marine data, and coastal monitoring tools.",
    "href": "https://api.tidesandcurrents.noaa.gov/api/prod/"
  },
  {
    "name": "SpaceX Latest Launch",
    "type": "Space data",
    "auth": "No key",
    "endpoint": "https://api.spacexdata.com/v5/launches/latest",
    "bestFor": "Launch data, rockets, missions, payloads, and space dashboards.",
    "href": "https://github.com/r-spacex/SpaceX-API"
  },
  {
    "name": "Launch Library Upcoming",
    "type": "Space data",
    "auth": "No key",
    "endpoint": "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=1",
    "bestFor": "Upcoming launches, agencies, launch pads, and mission countdown products.",
    "href": "https://thespacedevs.com/llapi"
  },
  {
    "name": "CoinPaprika",
    "type": "Crypto market data",
    "auth": "No key",
    "endpoint": "https://api.coinpaprika.com/v1/tickers/btc-bitcoin",
    "bestFor": "Crypto tickers, market caps, exchange data, and price widgets.",
    "href": "https://api.coinpaprika.com/"
  },
  {
    "name": "OpenDota Heroes",
    "type": "Gaming data",
    "auth": "No key",
    "endpoint": "https://api.opendota.com/api/heroes",
    "bestFor": "Dota heroes, esports experiments, game analytics, and fan tools.",
    "href": "https://docs.opendota.com/"
  },
  {
    "name": "Chess.com Player Stats",
    "type": "Gaming data",
    "auth": "No key",
    "endpoint": "https://api.chess.com/pub/player/hikaru/stats",
    "bestFor": "Chess player stats, leaderboards, profile widgets, and game dashboards.",
    "href": "https://www.chess.com/news/view/published-data-api"
  },
  {
    "name": "Scryfall Cards",
    "type": "Gaming data",
    "auth": "No key",
    "endpoint": "https://api.scryfall.com/cards/named?fuzzy=black%20lotus",
    "bestFor": "Magic card search, deck tools, card images, and collection apps.",
    "href": "https://scryfall.com/docs/api"
  },
  {
    "name": "YGOProDeck Card API",
    "type": "Gaming data",
    "auth": "No key",
    "endpoint": "https://db.ygoprodeck.com/api/v7/cardinfo.php?name=Dark%20Magician",
    "bestFor": "Yu-Gi-Oh card data, archetypes, deck builders, and card search.",
    "href": "https://ygoprodeck.com/api-guide/"
  },
  {
    "name": "xkcd JSON",
    "type": "Comics and media",
    "auth": "No key",
    "endpoint": "https://xkcd.com/info.0.json",
    "bestFor": "Comic metadata, daily content widgets, and playful developer demos.",
    "href": "https://xkcd.com/json.html"
  },
  {
    "name": "iTunes Search",
    "type": "Music and media",
    "auth": "No key",
    "endpoint": "https://itunes.apple.com/search?term=daft%20punk&entity=song&limit=1",
    "bestFor": "Music, podcasts, apps, media search, previews, and catalog examples.",
    "href": "https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/"
  },
  {
    "name": "MusicBrainz Artist Search",
    "type": "Music data",
    "auth": "No key",
    "endpoint": "https://musicbrainz.org/ws/2/artist/?query=artist:radiohead&fmt=json",
    "bestFor": "Music metadata, artist lookup, releases, recordings, and catalog enrichment.",
    "href": "https://musicbrainz.org/doc/MusicBrainz_API"
  },
  {
    "name": "Open Brewery DB",
    "type": "Food and places",
    "auth": "No key",
    "endpoint": "https://api.openbrewerydb.org/v1/breweries?by_city=san_diego&per_page=3",
    "bestFor": "Brewery search, local discovery, maps, and place-based product demos.",
    "href": "https://www.openbrewerydb.org/documentation"
  },
  {
    "name": "TheMealDB",
    "type": "Food data",
    "auth": "No key for test key",
    "endpoint": "https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata",
    "bestFor": "Recipes, meal categories, ingredients, cooking apps, and food discovery.",
    "href": "https://www.themealdb.com/api.php"
  },
  {
    "name": "TheCocktailDB",
    "type": "Food data",
    "auth": "No key for test key",
    "endpoint": "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita",
    "bestFor": "Cocktails, recipes, ingredients, menus, and nightlife demos.",
    "href": "https://www.thecocktaildb.com/api.php"
  },
  {
    "name": "Fake Store API",
    "type": "Commerce demo data",
    "auth": "No key",
    "endpoint": "https://fakestoreapi.com/products?limit=5",
    "bestFor": "Ecommerce mockups, product cards, carts, checkout demos, and UI testing.",
    "href": "https://fakestoreapi.com/docs"
  },
  {
    "name": "DummyJSON Products",
    "type": "Commerce demo data",
    "auth": "No key",
    "endpoint": "https://dummyjson.com/products?limit=5",
    "bestFor": "Products, carts, users, recipes, posts, and realistic prototype data.",
    "href": "https://dummyjson.com/docs"
  },
  {
    "name": "Platzi Fake Store",
    "type": "Commerce demo data",
    "auth": "No key",
    "endpoint": "https://api.escuelajs.co/api/v1/products?offset=0&limit=5",
    "bestFor": "Product grids, ecommerce prototypes, images, categories, and admin demos.",
    "href": "https://fakeapi.platzi.com/"
  },
  {
    "name": "Lorem Picsum List",
    "type": "Image data",
    "auth": "No key",
    "endpoint": "https://picsum.photos/v2/list?page=1&limit=5",
    "bestFor": "Placeholder images, galleries, cards, and visual prototyping.",
    "href": "https://picsum.photos/"
  },
  {
    "name": "WorldTimeAPI",
    "type": "Time data",
    "auth": "No key",
    "endpoint": "https://worldtimeapi.org/api/timezone/Europe/Helsinki",
    "bestFor": "Timezone data, current time, scheduling tools, and date-time experiments.",
    "href": "https://worldtimeapi.org/"
  },
  {
    "name": "ipify",
    "type": "Network utility",
    "auth": "No key",
    "endpoint": "https://api.ipify.org?format=json",
    "bestFor": "Public IP lookup, diagnostics, network widgets, and connectivity tests.",
    "href": "https://www.ipify.org/"
  },
  {
    "name": "ipwho.is",
    "type": "Network utility",
    "auth": "No key",
    "endpoint": "https://ipwho.is/",
    "bestFor": "IP geolocation, timezone hints, country lookup, and lightweight network demos.",
    "href": "https://ipwhois.io/documentation"
  },
  {
    "name": "Google DNS over HTTPS",
    "type": "Network utility",
    "auth": "No key",
    "endpoint": "https://dns.google/resolve?name=neatve.com&type=A",
    "bestFor": "DNS lookups, domain diagnostics, network teaching tools, and status panels.",
    "href": "https://developers.google.com/speed/public-dns/docs/doh"
  },
  {
    "name": "npm Downloads API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://api.npmjs.org/downloads/point/last-week/react",
    "bestFor": "npm package download charts, package popularity, and developer dashboards.",
    "href": "https://github.com/npm/registry/blob/main/docs/download-counts.md"
  },
  {
    "name": "npms.io Search",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://api.npms.io/v2/search?q=react&size=1",
    "bestFor": "npm package search, scoring, discovery, and open-source tooling.",
    "href": "https://api-docs.npms.io/"
  },
  {
    "name": "Bundlephobia Size API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://bundlephobia.com/api/size?package=react@latest",
    "bestFor": "Bundle size checks, frontend performance tools, and dependency reviews.",
    "href": "https://bundlephobia.com/api/size"
  },
  {
    "name": "Shields.io npm Badge JSON",
    "type": "Developer utility",
    "auth": "No key",
    "endpoint": "https://img.shields.io/npm/v/neatve.json",
    "bestFor": "Badge metadata, version widgets, package status, and README tooling.",
    "href": "https://shields.io/badges/npm-version"
  },
  {
    "name": "Homebrew Formula API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://formulae.brew.sh/api/formula/node.json",
    "bestFor": "Homebrew package metadata, versions, analytics, and developer dashboards.",
    "href": "https://formulae.brew.sh/docs/api/"
  },
  {
    "name": "Repology Project API",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://repology.org/api/v1/project/python",
    "bestFor": "Cross-distro package versions, release tracking, and dependency intelligence.",
    "href": "https://repology.org/api"
  },
  {
    "name": "Ecosyste.ms Package Lookup",
    "type": "Package data",
    "auth": "No key",
    "endpoint": "https://packages.ecosyste.ms/api/v1/packages/lookup?ecosystem=npm&name=react",
    "bestFor": "Package metadata across ecosystems, repositories, and dependency graphs.",
    "href": "https://packages.ecosyste.ms/docs/index.html"
  },
  {
    "name": "HNPWA News API",
    "type": "News and communities",
    "auth": "No key",
    "endpoint": "https://api.hnpwa.com/v0/news/1.json",
    "bestFor": "Hacker News-style feeds, story cards, discussion UIs, and reading apps.",
    "href": "https://github.com/tastejs/hacker-news-pwas/blob/master/docs/api.md"
  },
  {
    "name": "DEV Community Articles",
    "type": "News and communities",
    "auth": "No key",
    "endpoint": "https://dev.to/api/articles?top=1",
    "bestFor": "Developer articles, community content, blog discovery, and content feeds.",
    "href": "https://developers.forem.com/api"
  },
  {
    "name": "Bored API",
    "type": "Lifestyle data",
    "auth": "No key",
    "endpoint": "https://bored.api.lewagon.com/api/activity",
    "bestFor": "Activity ideas, playful apps, onboarding empty states, and random suggestions.",
    "href": "https://bored.api.lewagon.com/"
  },
  {
    "name": "Numbers API",
    "type": "Trivia data",
    "auth": "No key",
    "endpoint": "http://numbersapi.com/42/trivia?json",
    "bestFor": "Number facts, trivia widgets, education cards, and daily content snippets.",
    "href": "http://numbersapi.com/"
  },
  {
    "name": "Deck of Cards API",
    "type": "Games and education",
    "auth": "No key",
    "endpoint": "https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1",
    "bestFor": "Card games, probability lessons, blackjack demos, and game prototypes.",
    "href": "https://deckofcardsapi.com/"
  },
  {
    "name": "University Domains API",
    "type": "Education data",
    "auth": "No key",
    "endpoint": "http://universities.hipolabs.com/search?country=Finland",
    "bestFor": "University search, domain data, education apps, and school directories.",
    "href": "https://github.com/Hipo/university-domains-list-api"
  },
  {
    "name": "Digitraffic Finland Rail",
    "type": "Transport data",
    "auth": "No key",
    "endpoint": "https://rata.digitraffic.fi/api/v1/live-trains/station/HKI?departing_trains=5",
    "bestFor": "Finnish train departures, live transport boards, and mobility dashboards.",
    "href": "https://www.digitraffic.fi/en/railway-traffic/"
  },
  {
    "name": "Transport for London Status",
    "type": "Transport data",
    "auth": "No key for basic usage",
    "endpoint": "https://api.tfl.gov.uk/Line/Mode/tube/Status",
    "bestFor": "Tube line status, London mobility apps, transit alerts, and dashboards.",
    "href": "https://api.tfl.gov.uk/"
  },
  {
    "name": "Citi Bike GBFS Status",
    "type": "Transport data",
    "auth": "No key",
    "endpoint": "https://gbfs.citibikenyc.com/gbfs/en/station_status.json",
    "bestFor": "Bike-share station status, mobility maps, availability widgets, and GBFS demos.",
    "href": "https://github.com/MobilityData/gbfs"
  },
  {
    "name": "OpenSky Network States",
    "type": "Transport data",
    "auth": "No key for public endpoint",
    "endpoint": "https://opensky-network.org/api/states/all",
    "bestFor": "Aircraft state vectors, live flight maps, aviation dashboards, and geospatial demos.",
    "href": "https://openskynetwork.github.io/opensky-api/"
  }
];

export function findNeatveApi(query: string) {
  const normalizedQuery = query.toLowerCase().trim();

  return neatveApis.find((api) => api.name.toLowerCase() === normalizedQuery)
    ?? neatveApis.find((api) => `${api.name} ${api.type} ${api.bestFor}`.toLowerCase().includes(normalizedQuery))
    ?? null;
}
