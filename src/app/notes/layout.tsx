import ".././globals.css";

export default function NotesLayout({
      children,
    }: {
      children: React.ReactNode;
    }) {
      return (
        <html lang="en">
            <body>
             {children}
            </body>
        </html>
        );
    }

