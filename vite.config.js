//Import a função de configuração do próprio vite
import {defineconfig} from 'vite';

//Importa o plugin oficial do tailwind CSS v4
import tailwind from '@tailwindcss/vite';

//Exporta a configuração padrão do servidor 
export default defineconfig({
    //Adiciona o tailwind na lista de plugins do servidor vite
    plugins: [
        tailwindcss(),
    ]
});