import {gql} from "@apollo/client";

// export const REQUEST_FILE_UPLOAD_MUTATION = gql`
//     mutation RequestFileUpload($userId: ID!, $fileType: fileEnum, $uploadFor: IUploadFor) {
//         requestFileUpload(userId: $userId, fileType: $fileType, uploadFor: $uploadFor)
//     }
// `


export const PICTURE_FILE_UPLOAD_MUTATION = gql`
    mutation UpdateHousemate($data: updateHousemateInput) {
        updateHousemate(data: $data)
    }
`

