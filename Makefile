.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara891 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara891 demo

grafico:
	./bin/ara891 grafico assets/grafico.svg

serve:
	./bin/ara891 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara891 grafico /tmp/ara891-grafico-check.svg
	diff assets/grafico.svg /tmp/ara891-grafico-check.svg
	./bin/ara891 demo > /dev/null
	./bin/ara891 plano exemplo/treino-demo.json > /dev/null
	./bin/ara891 pauta exemplo/treino-demo.json --svg /tmp/ara891-pauta.svg > /dev/null
	./bin/ara891 folha exemplo/treino-demo.json --svg /tmp/ara891-folha.svg > /dev/null

clean:
	rm -rf node_modules dist
