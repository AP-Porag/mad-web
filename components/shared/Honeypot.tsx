// components/shared/Honeypot.tsx
import { HONEYPOT_FIELD } from "@/lib/bot-protection-shared"

type HoneypotProps = {
    id: string
    /** Callback that receives the hidden input (pass bot.honeypot from useBotProtection). */
    onMount?: (element: HTMLInputElement | null) => void
}

/** Hidden from people and assistive tech. Bots that auto-fill every input fill this one too. */
export function Honeypot({ id, onMount }: HoneypotProps): React.JSX.Element {
    return (
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={id}>Website</label>
            <input
                ref={onMount}
                id={id}
                name={HONEYPOT_FIELD}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
            />
        </div>
    )
}
