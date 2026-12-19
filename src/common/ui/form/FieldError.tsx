/** Message d'erreur affiché sous un champ. */
export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p className="f-err" id={`err-${id}`}>
      {message}
    </p>
  );
}
