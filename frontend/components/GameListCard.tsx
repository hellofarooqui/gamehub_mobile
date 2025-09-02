import React from "react";

import WinnerUpdateModal from "./WinnerUpdateModal";
import { CircleCheck, Crown, Frown } from "lucide-react-native";
import CrownIcon from "../assets/images/crown.png";
import EggIcon from "../assets/images/egg.png";
import { readableDate } from "@/utils/readableDate";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { green } from "react-native-reanimated/lib/typescript/Colors";

const GameListCard = ({ game }) => {
  const [showWinnerUpdateModal, setShowWinnerUpdateModal] =
    React.useState(false);
  return (
    <TouchableOpacity onPress={() => setShowWinnerUpdateModal(true)}>
      <View className="bg-slate-200/20 backdrop-blur-2xl rounded-[20px] border-2 border-slate-200/20 overflow-hidden flex flex-col gap-y-1 p-6 mb-4 hover:scale-105 transition-transform ease-in-out duration-200">
        {game.winner && (
          <CircleCheck className="absolute top-2 right-2 text-green-500" style={{position:"absolute", right:12, top:12}} color={"yellow"} />
        )}
        {/* <h3 className="text-sm font-semibold">{game.teams[0].name} vs {game.teams[1].name}</h3> */}
        <View>
          {game.name && (
            <Text className="text-white text-[16px] text-center bg-slate-200/20 rounded-[10px] mb-2 leading-10">
              {game.name}
            </Text>
          )}
        </View>
        <View
          className="flex-row w-full items-center justify-center gap-x-8 my-2"
          style={{ marginVertical: 8 }}
        >
          <View className="flex gap-y-2 justify-center items-center">
            <View className="rounded-xl bg-slate-200/20 border-2 border-slate-200/40 w-16 h-16 flex justify-center items-center">
              {game.winner &&
                (game.winner._id === game.teams[0]._id ? (
                  <Image
                    source={CrownIcon}
                    className="w-10 h-10 object-cover animate-bounce"
                  />
                ) : (
                  <Image source={EggIcon} className="w-8 h-8 object-cover" />
                ))}
            </View>
            <Text className=" text-center text-lg text-slate-200">
              {game.teams[0].name}
            </Text>
          </View>

          <Text className="text-center text-slate-200">VS</Text>

          <View className="flex flex-col gap-y-2  justify-center items-center">
            <View className="rounded-xl  bg-slate-200/20 border-2 border-slate-200/40 w-16 h-16 flex justify-center items-center">
              {game.winner &&
                (game.winner._id === game.teams[1]._id ? (
                  <Image
                    source={CrownIcon}
                    className="w-10 h-10 object-cover animate-bounce"
                  />
                ) : (
                  <Image source={EggIcon} className="w-8 h-8 object-cover" />
                ))}
            </View>
            <Text className="text-sm text-center">{game.teams[1].name}</Text>
          </View>
        </View>
        <Text className="text-[16px] text-center rounded-[10px] font-thin p-1 py-2 bg-slate-200/20 text-slate-200">
          Date: {readableDate(game.scheduledDate)}
        </Text>

        {showWinnerUpdateModal && (
          <WinnerUpdateModal
            game={game}
            onClose={() => setShowWinnerUpdateModal(false)}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};
export default GameListCard;
