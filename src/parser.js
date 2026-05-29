
export function extractLatestVideo(json) {
  try {
    // TikTok structure mới
    const defaultScope =
      json?.__DEFAULT_SCOPE__;

    if (!defaultScope) {
      throw new Error(
        '__DEFAULT_SCOPE__ not found'
      );
    }

    // tìm object có itemList
    let itemModule = null;

    for (const key of Object.keys(defaultScope)) {
      const obj = defaultScope[key];

      if (
        obj &&
        typeof obj === 'object' &&
        obj.itemList
      ) {
        itemModule = obj;
        break;
      }
    }

    if (!itemModule) {
      throw new Error(
        'itemList not found'
      );
    }

    const itemList =
      itemModule.itemList;

    if (
      !Array.isArray(itemList) ||
      itemList.length === 0
    ) {
      throw new Error(
        'No videos found'
      );
    }

    const latest = itemList[0];

    // user info
    let username = null;
    let nickname = null;

    for (const key of Object.keys(defaultScope)) {
      const obj = defaultScope[key];

      if (
        obj &&
        obj.userInfo &&
        obj.userInfo.user
      ) {
        username =
          obj.userInfo.user.uniqueId;

        nickname =
          obj.userInfo.user.nickname;

        break;
      }
    }

    return {
      username,
      nickname,
      videoId: latest.id,
      description: latest.desc,
      createTime: latest.createTime,
      url:
        `https://www.tiktok.com/@${username}/video/${latest.id}`,
      cover:
        latest.video?.cover ||
        latest.video?.dynamicCover,
      stats: latest.stats
    };
  } catch (err) {
    console.error(
      'extractLatestVideo error:',
      err
    );

    return null;
  }
}

