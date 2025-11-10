import { mockData } from '../data';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          &copy; {new Date().getFullYear()} {mockData.name}. Todos os direitos reservados.
        </p>
        <p className="margin-top-1">
          Desenvolvido com React + Next.js.
        </p>
      </div>
    </footer>
  );
}