export default function SqlEditor({ value, onChange, disabled, placeholder }) {
    return (
        <textarea
            className="sql-editor"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            placeholder={placeholder || 'Escreva sua consulta SQL aqui...'}
            spellCheck={false}
            rows={4}
        />
    );
}