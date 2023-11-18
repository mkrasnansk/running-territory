import { makeRedirectUri, useAuthRequest } from "expo-auth-session";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { ButtonStyled } from "./ButtonStyled";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setToken } from "../store/features/auth/accessSlice";
import { removeActivities, setActivities } from "../store/features/activities/activitiesSlice";

const discovery = {
  authorizationEndpoint: "https://www.strava.com/oauth/mobile/authorize",
  tokenEndpoint: "https://www.strava.com/oauth/token",
  revocationEndpoint: "https://www.strava.com/oauth/deauthorize",
};

const id = process.env.REACT_APP_STRAVA_ID;
const secret = process.env.REACT_APP_STRAVA_SECRET;
const refreshToken = process.env.REACT_APP_STRAVA_REFRESH_TOKEN;
const accessToken = process.env.REACT_APP_STRAVA_ACCESS_TOKEN;
const activities_link = "https://www.strava.com/api/v3/athlete";

const responseType = "code";
const approvalPrompt = "auto";
const scope = "read_all";

const redirectUri = `exp://192.168.0.180:8081`;
const authUrl = `https://www.strava.com/oauth/mobile/authorize?client_id=${id}&redirect_uri=${redirectUri}&response_type=${responseType}&approval_prompt=${approvalPrompt}&scope=${scope}`;

WebBrowser.maybeCompleteAuthSession();

export default function StravaDataContainer() {
  const dispatch = useDispatch();
  const localToken = useSelector((state) => state.access.token);
  const activities = useSelector((state) => state.activities.data);
  const [page, setPage] = useState(2)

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
  //------------------------------------------------------------------------------------------------------------------------------------------authStrava
  const authStrava = async () => {
    const res = await request.promptAsync(discovery.authorizationEndpoint);
    const oauthUrl = `https://www.strava.com/oauth/token?client_id=${id}&client_secret=${secret}&code=${res.params.code}&grant_type=authorization_code`;
    // console.log(oauthUrl);
    const authCall = await axios.post(oauthUrl);
    // console.log(authCall);
    const activitiesCall = await axios.get(
      `https://www.strava.com/api/v3/athlete/activities?access_token=${authCall.data.access_token}`
    );
    dispatch(setToken(authCall.data.access_token));
    dispatch(setActivities(activitiesCall.data))
  };

  //------------------------------------------------------------------------------------------------------------------------------------------refreshStrava
  const refreshStrava = async () => {
    console.log("refresh");
    const activitiesCall = await axios.get(
      `https://www.strava.com/api/v3/athlete/activities?access_token=${localToken}`
    );
    dispatch(setActivities(activitiesCall.data))
  };

  //------------------------------------------------------------------------------------------------------------------------------------------handleAddNext30Activities
  const handleAddNext30Activities = async () => {
    console.log("add 30");
    const activitiesCall = await axios.get(
      `https://www.strava.com/api/v3/athlete/activities?access_token=${localToken}&page=${page}`
    );
    dispatch(setActivities(activitiesCall.data))
    setPage(page + 1)
  };
  
  //------------------------------------------------------------------------------------------------------------------------------------------handleRemoveActivities
  const handleRemoveActivities = () => {
    dispatch(removeActivities())
  }

  useEffect(() => {
    // console.log(process.env.REACT_APP_STRAVA_ACCESS_TOKEN);
    // console.log("4bbfb549dba480179e27ddf5bd7114ca43e5b7fa");
    // console.log(activities);
    // console.log(localToken);
    // console.log(page);
  }, [localToken, activities]);

  return (
    <View className="flex space-y-4">
      <View>
        <ButtonStyled text="Connect to strava" cb={authStrava} />
      </View>
      <View>
        <ButtonStyled text="Refresh data" cb={refreshStrava} />
      </View>
      <View>
        <ButtonStyled text="Add next 30 data" cb={handleAddNext30Activities} />
      </View>
      <View>
        <ButtonStyled text="Remove data" cb={handleRemoveActivities} />
      </View>
    </View>
  );
}
