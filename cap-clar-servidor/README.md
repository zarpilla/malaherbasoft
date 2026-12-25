# La sala de Cap clar

Servidor petit per jugar de dos en dos a `/cap-clar/#sala`: qui obre taula surt a la llista i un altre s'hi apunta. Cap dependència i res desat:
noms (animals a l'atzar), taules i partides són només a la memòria, i es perden en reiniciar-lo. No hi ha text lliure: només frases fetes.
Els navegadors pregunten cada segon i mig a `POST /api/taula`. Si no respon, la web amaga la sala i la resta funciona igual.

```bash
node --test cap-clar-servidor/servidor.test.mjs
# actualitzar-lo (la CI de la web no ho fa):
scp cap-clar-servidor/{servidor.mjs,compose.yaml,nginx.sh} webcoop@malaherbasoft.cat:cap-clar/
ssh webcoop@malaherbasoft.cat 'cd ~/cap-clar && docker compose up -d --force-recreate'
```

La ruta a nginx es posa un sol cop amb `sudo ~/cap-clar/nginx.sh` (`enrere` la treu).
