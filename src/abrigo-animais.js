class AbrigoAnimais {
    animaisDisponiveis = {
        Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
        Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
        Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
        Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
        Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
        Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
        Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
        const brinquedos1 = brinquedosPessoa1.split(",");
        const brinquedos2 = brinquedosPessoa2.split(",");
        const animaisConsiderados = ordemAnimais.split(",");

        const erroValidacao = this.validarEntradas(
            animaisConsiderados,
            brinquedos1,
            brinquedos2
        );
        if (erroValidacao) return erroValidacao;

        const animaisAdotadosPorPessoa = { 1: [], 2: [] };
        const resultadoFinal = [];

        for (const nomeAnimal of animaisConsiderados) {
            const animalAtual = this.animaisDisponiveis[nomeAnimal];

            const pessoa1Apta = this.estaApto(
                animalAtual,
                brinquedos1,
                nomeAnimal,
                animaisConsiderados.length > 1
            );

            const pessoa2Apta = this.estaApto(
                animalAtual,
                brinquedos2,
                nomeAnimal,
                animaisConsiderados.length > 1
            );

            const podeAdotarPessoa1 =
                pessoa1Apta &&
                animaisAdotadosPorPessoa[1].length < 3 &&
                !this.temConflitoBrinquedos(
                    animalAtual,
                    animaisAdotadosPorPessoa[1]
                );

            const podeAdotarPessoa2 =
                pessoa2Apta &&
                animaisAdotadosPorPessoa[2].length < 3 &&
                !this.temConflitoBrinquedos(
                    animalAtual,
                    animaisAdotadosPorPessoa[2]
                );

            let adotado = false;
            if (podeAdotarPessoa1 && !podeAdotarPessoa2) {
                resultadoFinal.push(`${nomeAnimal} - pessoa 1`);
                animaisAdotadosPorPessoa[1].push(animalAtual);
                adotado = true;
            } else if (!podeAdotarPessoa1 && podeAdotarPessoa2) {
                resultadoFinal.push(`${nomeAnimal} - pessoa 2`);
                animaisAdotadosPorPessoa[2].push(animalAtual);
                adotado = true;
            }

            if (!adotado) {
                resultadoFinal.push(`${nomeAnimal} - abrigo`);
            }
        }

        return { lista: resultadoFinal.sort() };
    }

    temConflitoBrinquedos(novoAnimal, animaisJaAdotados) {
        if (animaisJaAdotados.length === 0) return false;

        const brinquedosNovoAnimal = new Set(novoAnimal.brinquedos);

        if (novoAnimal.tipo === "gato") {
            for (const animal of animaisJaAdotados) {
                for (const brinquedo of animal.brinquedos) {
                    if (brinquedosNovoAnimal.has(brinquedo)) return true;
                }
            }
        }

        for (const animalAdotado of animaisJaAdotados) {
            if (animalAdotado.tipo === "gato") {
                const brinquedosGatoAdotado = new Set(animalAdotado.brinquedos);
                for (const brinquedoNovo of brinquedosNovoAnimal) {
                    if (brinquedosGatoAdotado.has(brinquedoNovo)) return true;
                }
            }
        }

        return false;
    }

    estaApto(animal, brinquedosPessoa, nomeAnimal, temCompanhia) {
        if (nomeAnimal === "Loco") {
            return (
                temCompanhia &&
                animal.brinquedos.every((b) => brinquedosPessoa.includes(b))
            );
        }

        let indiceEncontrado = -1;
        for (const brinquedoAnimal of animal.brinquedos) {
            const proximoIndice = brinquedosPessoa.findIndex(
                (b, i) => i > indiceEncontrado && b === brinquedoAnimal
            );
            if (proximoIndice === -1) return false;
            indiceEncontrado = proximoIndice;
        }
        return true;
    }

    validarEntradas(animais, brinquedos1, brinquedos2) {
        if (new Set(animais).size !== animais.length)
            return { erro: "Animal inválido" };
        for (const animal of animais) {
            if (!this.animaisDisponiveis[animal])
                return { erro: "Animal inválido" };
        }

        const brinquedosValidos = new Set([
            "RATO",
            "BOLA",
            "LASER",
            "CAIXA",
            "NOVELO",
            "SKATE",
        ]);
        const validarBrinquedos = (brinquedos) => {
            if (new Set(brinquedos).size !== brinquedos.length) return false;
            for (const b of brinquedos) {
                if (!brinquedosValidos.has(b.toUpperCase())) return false;
            }
            return true;
        };

        if (
            !validarBrinquedos(brinquedos1) ||
            !validarBrinquedos(brinquedos2)
        ) {
            return { erro: "Brinquedo inválido" };
        }
        return null;
    }
}

export { AbrigoAnimais as AbrigoAnimais };
