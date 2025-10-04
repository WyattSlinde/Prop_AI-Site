
export const metadata = { title: "Prop AI", description: "Find. Price. Market. Faster." };

import "./globals.css";

export default function RootLayout({ children }) {
  const setInitialTheme = `(function(){
    try {
      const t = localStorage.getItem('theme');
      if(t === 'dark'){ document.documentElement.classList.add('dark'); }
      else { document.documentElement.classList.remove('dark'); }
    } catch(e){}
  })()`;

  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: setInitialTheme }} />
      </head>
      <body className="bg-white text-black dark:bg-black dark:text-white transition-colors">
        {children}
      </body>
    </html>
  );
}
