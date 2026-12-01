import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Blackwood Barber | Estúdio de barbearia',description:'Projeto demonstrativo de barbearia com serviços, galeria e agendamento pelo WhatsApp.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
