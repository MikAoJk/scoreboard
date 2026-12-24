import {useState} from "react";
import PlayerScoreModal from "@/components/PlayerScoreModal";


interface ChangePlayerScoreProps {
    playerName: string;
    onAddChangePlayerScore: (action: number) => void;
    onSubstractChangePlayerScore: (action: number) => void;
}

const ChangePlayerScore = (changePlayerScoreProp: ChangePlayerScoreProps) => {

    const saveAddPlayerScoreHandler = (enteredScore: number) => {
        changePlayerScoreProp.onAddChangePlayerScore(enteredScore)
        setIsEditing(false)
    }

    const saveSubstractPlayerScoreHandler = (enteredScore: number) => {
        changePlayerScoreProp.onSubstractChangePlayerScore(enteredScore)
        setIsEditing(false)
    }

    const [isEditing, setIsEditing] = useState(false)

    const [isAddButtomClicked, setIAddButtomClicked] = useState(false)

    const startAddEditingHandler = () => {
        setIsEditing(true)
        setIAddButtomClicked(true)
    }

    const startSubstractEditingHandler = () => {
        setIsEditing(true)
        setIAddButtomClicked(false)
    }

    const stopEditingHandler = () => {
        setIsEditing(false)
    }

    return (
        <div>
            {!isEditing && <button onClick={startAddEditingHandler} type="button"
                                   className="cursor-pointer bg-sky-500 text-white rounded mr-2 md:mr-10 font-bold py-2 px-4">+</button>}
            {!isEditing && <button onClick={startSubstractEditingHandler} type="button"
                                   className="cursor-pointer bg-sky-500 text-white rounded font-bold py-2 px-4">-</button>}

            {isEditing && isAddButtomClicked &&
                <PlayerScoreModal onSavePlayerScore={saveAddPlayerScoreHandler} onCancel={stopEditingHandler}
                                  arithmeticSign={ArithmeticSign.Add} playerName={changePlayerScoreProp.playerName}/>}
            {isEditing && !isAddButtomClicked &&
                <PlayerScoreModal onSavePlayerScore={saveSubstractPlayerScoreHandler} onCancel={stopEditingHandler}
                                  arithmeticSign={ArithmeticSign.Subtract} playerName={changePlayerScoreProp.playerName}/>}
        </div>
    )
}

export enum ArithmeticSign {
    Subtract = "Subtract",
    Add = "Add"
}

export default ChangePlayerScore
