import { UiButton, UiInput } from "net-ui-1";

import { useState } from "react";

const Feedback = () => {
    const [input, setInput] = useState<string>("");

    const submit = () => {
        console.log("input", input);
    };

    return (
        <div>
            <h3>Оставьте заявку</h3>

            {input}
            <UiInput value={input} setValue={setInput} />

            <div>*Мы обработаем вашу заявку</div>

            <UiButton theme="contained" onClick={submit}>
                Отправить
            </UiButton>
        </div>
    );
};

export default Feedback;