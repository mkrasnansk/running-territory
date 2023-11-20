import { makeRedirectUri, useAuthRequest } from "expo-auth-session";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { ButtonStyled } from "./ButtonStyled";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { removeAccess, setCode, setRefresh, setToken } from "../store/features/auth/accessSlice";
import { removeActivities, setActivities } from "../store/features/activities/activitiesSlice";
import { checkNewActivities } from "../helpers/stravaDataFunctions";

const discovery = {
  authorizationEndpoint: "https://www.strava.com/oauth/mobile/authorize",
  tokenEndpoint: "https://www.strava.com/oauth/token",
  revocationEndpoint: "https://www.strava.com/oauth/deauthorize",
};

const id = process.env.REACT_APP_STRAVA_ID;
const secret = process.env.REACT_APP_STRAVA_SECRET;
const responseType = "code";
const approvalPrompt = "auto";
const scope = "read_all";

const redirectUri = `exp://192.168.0.180:8081`;
const authUrl = `https://www.strava.com/oauth/mobile/authorize?client_id=${id}&redirect_uri=${redirectUri}&response_type=${responseType}&approval_prompt=${approvalPrompt}&scope=${scope}`;

WebBrowser.maybeCompleteAuthSession();

export default function StravaDataContainer() {
  const dispatch = useDispatch();
  const localToken = useSelector((state) => state.access.token);
  const colors = useSelector((state) => state.colors);
  const activities = useSelector((state) => state.activities.data);

  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: id,
      scopes: ["activity:read_all"],
      redirectUri: makeRedirectUri({
        native: authUrl,
      }),
    },
    discovery
  );
  //------------------------------------------------------------------------------------------------------------------------------------------handleAddNext30Activities
  const handleAddNext30Activities = async (page, access) => {
    console.log("add 30");
    const activitiesCall = await axios.get(
      `https://www.strava.com/api/v3/athlete/activities?access_token=${access}&page=${page}&per_page=200`
    );
    return activitiesCall.data
  };

  //------------------------------------------------------------------------------------------------------------------------------------------authStrava
  const authStrava = async () => {
    const res = await request.promptAsync(discovery.authorizationEndpoint);
    const oauthUrl = `https://www.strava.com/oauth/token?client_id=${id}&client_secret=${secret}&code=${res.params.code}&grant_type=authorization_code`;
    // console.log(oauthUrl);
    dispatch(setCode(res.params.code))
    const authCall = await axios.post(oauthUrl);

    dispatch(setRefresh(authCall.data.refresh_token));
    dispatch(setToken(authCall.data.access_token));


    let newsActivities = []
    let page = 1
    let isFullPage
    console.log('full page');
    do {
      console.log('next do');
      isFullPage = await handleAddNext30Activities(page, authCall.data.access_token)
      newsActivities = checkNewActivities(isFullPage, newsActivities)
      page += 1
      console.log(newsActivities.length);
    } while (isFullPage.length === 200 && newsActivities.length < 600);


    dispatch(setActivities(newsActivities))

  };

  //------------------------------------------------------------------------------------------------------------------------------------------handleRemoveActivities
  const handleRemoveActivities = () => {
    dispatch(removeActivities())
    // dispatch(removeAccess(''))
  }

  useEffect(() => {
    // console.log(localCode);
    // console.log(localToken);
    // console.log(localRefresh, 'refresh');
  }, [localToken, activities]);

  return (
    <View className="flex flex-col space-y-4">
      <View>
        <ButtonStyled text="Connect to strava" icon='faStrava' color={colors.strava} iconType={'isBrand'} iconSize={25} cb={authStrava} />
      </View>
      <View>
        <ButtonStyled text="Remove data" icon='faTrash' color={colors.strava} iconType={'isSolid'} iconSize={25} cb={handleRemoveActivities} />
      </View>
    </View>
  );
}
