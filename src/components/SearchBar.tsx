import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useRouter } from '../lib/router';

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  compact?: boolean;
  onSubmitted?: () => void;
  id?: string;
}

export function SearchBar({
  initialQuery = '',
  placeholder = 'Cerca rosari, croci, battesimo…',
  compact = false,
  onSubmitted,
  id = 'site-search',
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const { navigate } = useRouter();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/ricerca?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/ricerca');
    }
    if (onSubmitted) onSubmitted();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Ricerca nel catalogo"
      className={`relative flex items-center ${compact ? 'w-56 lg:w-64' : 'w-full'}`}
    >
      <label htmlFor={id} className="sr-only">
        Cerca articoli sacri, categorie o occasioni
      </label>
      <input
        id={id}
        type="search"
        maxLength={120}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className={`w-full border border-[#dedbd2] bg-white text-[#171717] placeholder:text-[#5c5952] transition-colors focus:border-[#7a5e21] focus:outline-none ${
          compact
            ? 'h-9 rounded-sm pl-3 pr-9 text-base sm:text-sm'
            : 'h-12 rounded-sm pl-4 pr-12 text-base'
        }`}
      />
      <button
        type="submit"
        aria-label="Avvia ricerca"
        className={`absolute right-0 top-0 flex items-center justify-center text-[#5c5952] transition-colors hover:text-[#171717] ${
          compact ? 'h-9 w-9' : 'h-12 w-12'
        }`}
      >
        <Search className={compact ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />
      </button>
    </form>
  );
}
