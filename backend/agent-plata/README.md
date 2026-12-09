# Backend pentru cursul Claude

Aceste fișiere sunt sursa serviciului Node `agent-plata` instalat pe server. Fișierul de mediu `/var/www/agent-plata/.env` nu intră în repository.

Endpointul intern `/api/manual/analytics` agregă checkout-urile Stripe pentru dashboardul de administrare. Ascultă numai pe loopback și cere `CLAUDE_ANALYTICS_SHARED_SECRET`; API-ul Danensoft transmite secretul doar server-la-server. Răspunsul conține număr de checkout-uri, plăți și sume, fără nume, e-mailuri sau ID-uri Stripe.

După confirmarea plății de către Stripe, serviciul trimite IP-ul clientului către API-ul Danensoft prin loopback și cu același secret. API-ul îl păstrează în tabelul privat de analytics; nu trimite IP-ul la Stripe sau la servicii de locație.

La rotirea secretului, actualizați atât `/var/www/agent-plata/.env`, cât și `/etc/danen/api.env`, apoi reporniți `agent-plata.service` și `danen-api.service`.
